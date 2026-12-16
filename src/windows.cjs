const koffi = require("koffi"),
  os = require("node:os");
const user = koffi.load("user32.dll");
const send = user.func("uint32_t SendInput(uint32_t, void *, int)");
const map = user.func("uint32_t MapVirtualKeyW(uint32_t, uint32_t)");
const keys = {
  Ctrl: 17,
  Shift: 16,
  Alt: 18,
  Win: 91,
  Enter: 13,
  Tab: 9,
  Space: 32,
  Esc: 27,
  Backspace: 8,
  Delete: 46,
  Home: 36,
  End: 35,
  Left: 37,
  Up: 38,
  Right: 39,
  Down: 40,
  PageUp: 33,
  PageDown: 34,
  PrintScreen: 44,
  Mute: 173,
  VolumeDown: 174,
  VolumeUp: 175,
  Next: 176,
  Previous: 177,
  Stop: 178,
  PlayPause: 179,
  Comma: 188,
  Period: 190,
  Slash: 191,
  Backtick: 192,
  Minus: 189,
  Plus: 187,
};
for (let c of "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789") keys[c] = c.charCodeAt(0);
for (let i = 1; i <= 12; i++) keys["F" + i] = 111 + i;
const held = new Set();
function input(buffers) {
  if (
    buffers.length &&
    send(buffers.length, Buffer.concat(buffers), 40) !== buffers.length
  )
    throw Error("Windows declined input. Focus a non-elevated app.");
}
function keyEvent(code, up = false, unicode = false) {
  const b = Buffer.alloc(40);
  b.writeUInt32LE(1);
  b.writeUInt16LE(unicode ? 0 : code, 8);
  b.writeUInt16LE(unicode ? code : map(code, 0), 10);
  b.writeUInt32LE(
    (unicode
      ? 4
      : (code >= 33 && code <= 46) ||
          code === 91 ||
          (code >= 173 && code <= 179)
        ? 1
        : 0) | (up ? 2 : 0),
    12,
  );
  return b;
}
function parse(chord) {
  const names = chord.split("+");
  if (
    names.length > 5 ||
    !names.every((k) => Object.hasOwn(keys, k)) ||
    new Set(names).size !== names.length
  )
    throw Error("Invalid shortcut");
  return names.map((k) => keys[k]);
}
function tap(chord) {
  const codes = parse(chord);
  input([
    ...codes.map((k) => keyEvent(k)),
    ...codes.reverse().map((k) => keyEvent(k, true)),
  ]);
}
function hold(key, down) {
  const k = keys[key];
  if (!Object.hasOwn(keys, key) || held.has(k) === down) return;
  input([keyEvent(k, !down)]);
  if (down) held.add(k);
  else held.delete(k);
}
function typeText(value) {
  const events = [];
  for (let i = 0; i < value.length; i++) {
    const c = value.charCodeAt(i);
    if (c >= 32 && c !== 127)
      events.push(keyEvent(c, false, true), keyEvent(c, true, true));
  }
  input(events);
}
let dragging = false;
function mouse(which, x = 0, y = 0) {
  const flags = {
    move: 1,
    left: 2,
    leftUp: 4,
    right: 8,
    rightUp: 16,
    scroll: 2048,
  };
  if (!Object.hasOwn(flags, which)) return;
  const b = Buffer.alloc(40);
  b.writeInt32LE(x, 8);
  b.writeInt32LE(y, which === "scroll" ? 16 : 12);
  b.writeUInt32LE(flags[which], 20);
  input([b]);
  if (which === "left" || which === "leftUp") dragging = which === "left";
}
function release() {
  for (const k of held)
    try {
      input([keyEvent(k, true)]);
    } catch {}
  held.clear();
  if (dragging)
    try {
      mouse("leftUp");
    } catch {}
}
function gpuSampler() {
  try {
    const lib = koffi.load("pdh.dll");
    const open = lib.func(
        "int32_t PdhOpenQueryW(void*,uintptr_t,_Out_ void**)",
      ),
      add = lib.func(
        "int32_t PdhAddEnglishCounterW(void*,str16,uintptr_t,_Out_ void**)",
      ),
      collect = lib.func("int32_t PdhCollectQueryData(void*)"),
      array = lib.func(
        "int32_t PdhGetFormattedCounterArrayW(void*,uint32_t,_Inout_ uint32_t*,_Out_ uint32_t*,void*)",
      );
    const q = [null],
      c = [null];
    if (
      open(null, 0, q) ||
      add(q[0], "\\GPU Engine(*)\\Utilization Percentage", 0, c) ||
      collect(q[0])
    )
      return () => null;
    return () => {
      if (collect(q[0])) return null;
      const size = [0],
        count = [0];
      array(c[0], 512, size, count, null);
      if (!size[0] || size[0] > 16777216) return null;
      const data = Buffer.alloc(size[0]);
      if (array(c[0], 512, size, count, data)) return null;
      // Counter items on x64 contain a pointer, a status and a double.
      const sums = new Map();
      for (let i = 0; i < count[0]; i++) {
        const off = i * 24;
        if (data.readUInt32LE(off + 8) > 1) continue;
        const name = koffi.decode.string16(data.readBigUInt64LE(off));
        const engine = name.replace(/^pid_\d+_/, "");
        sums.set(engine, (sums.get(engine) || 0) + data.readDoubleLE(off + 16));
      }
      return sums.size
        ? Math.round(Math.min(100, Math.max(...sums.values())))
        : null;
    };
  } catch {
    return () => null;
  }
}
function times() {
  return os
    .cpus()
    .reduce(
      ([idle, total], core) => [
        idle + core.times.idle,
        total + Object.values(core.times).reduce((a, b) => a + b, 0),
      ],
      [0, 0],
    );
}
const gpu = gpuSampler(),
  nv = nvidiaSampler();
let prev = times();
function sample() {
  const now = times(),
    cpu =
      now[1] === prev[1]
        ? null
        : Math.max(
            0,
            Math.min(
              100,
              Math.round(
                100 * (1 - (now[0] - prev[0]) / Math.max(1, now[1] - prev[1])),
              ),
            ),
          );
  prev = now;
  let utilization = null;
  try {
    utilization = gpu();
  } catch {}
  if (utilization === null) utilization = nv();
  return {
    cpu,
    ram: Math.round(100 * (1 - os.freemem() / os.totalmem())),
    gpu: utilization,
    total: Math.round(os.totalmem() / 1073741824),
    model: os.cpus()[0]?.model || "CPU",
  };
}
module.exports = { sample, keys, parse, tap, hold, typeText, release, mouse };

function nvidiaSampler() {
  try {
    const lib = koffi.load("C:/Windows/System32/nvml.dll");
    const init = lib.func("int nvmlInit_v2()"),
      handle = lib.func(
        "int nvmlDeviceGetHandleByIndex_v2(unsigned int, _Out_ void **)",
      ),
      get = lib.func("int nvmlDeviceGetUtilizationRates(void *, void *)");
    const device = [null],
      rates = Buffer.alloc(8);
    if (init() || handle(0, device)) return () => null;
    return () => (get(device[0], rates) === 0 ? rates.readUInt32LE(0) : null);
  } catch {
    return () => null;
  }
}
