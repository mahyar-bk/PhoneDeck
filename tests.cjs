const test = require("node:test"),
  assert = require("node:assert/strict");
const { WebSocketServer, WebSocket } = require("ws");
const { pair, channel } = require("./src/channel.cjs"),
  { host } = require("./src/host.cjs");
const { defaults } = require("./src/decks.cjs");
const { once } = require("node:events");
const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os");
test("Encrypted sessions match codes and reject replay and tampering", () => {
  const a = pair(),
    b = pair(),
    host = channel(a, b.pub, true),
    phone = channel(b, a.pub, false);
  assert.equal(host.code, phone.code);
  const packet = phone.send({ kind: "text", key: "سلام" });
  assert.equal(host.read(packet).key, "سلام");
  assert.throws(() => host.read(packet));
  const fake = host.send({ approved: true });
  fake[3] ^= 1;
  assert.throws(() => phone.read(fake));
});
test("All default shortcuts have valid Windows key mappings", () => {
  const win = require("./src/windows.cjs");
  for (const d of defaults)
    for (const t of d.items) assert.ok(win.parse(t.chord).length);
  assert.throws(() => win.parse("Invalid+keys"));
  const metrics = win.sample();
  assert(metrics.ram >= 0 && metrics.ram <= 100);
});
test(
  "Local OBS protocol fixture exercises scenes, recording, live state and mute",
  { timeout: 8500 },
  async (t) => {
    const obs = require("./src/obs.cjs")(() => {});
    const wss = new WebSocketServer({ host: "127.0.0.1", port: 0 });
    t.after(() => {
      obs.stop();
      for (const c of wss.clients) c.terminate();
      wss.close();
    });
    await once(wss, "listening");
    let scene = "Desk",
      record = false,
      stream = false,
      muted = false;
    wss.on("connection", (ws) => {
      const reply = (op, d) => ws.send(JSON.stringify({ op, d }));
      reply(0, { obsWebSocketVersion: "5.0.0", rpcVersion: 1 });
      ws.on("message", (raw) => {
        const { op, d } = JSON.parse(raw);
        if (op === 1) return reply(2, { negotiatedRpcVersion: 1 });
        if (op !== 6) return;
        const { requestId, requestType, requestData } = d;
        if (requestType === "SetCurrentProgramScene")
          scene = requestData.sceneName;
        if (requestType === "ToggleRecord") record = !record;
        if (requestType === "ToggleStream") stream = !stream;
        if (requestType === "ToggleInputMute") muted = !muted;
        const responseData =
          {
            GetSceneList: {
              currentProgramSceneName: scene,
              scenes: [{ sceneName: "Desk" }, { sceneName: "Main" }],
            },
            GetRecordStatus: { outputActive: record },
            GetStreamStatus: { outputActive: stream },
            GetInputList: {
              inputs: [{ inputName: "Mic", inputKind: "wasapi_input_capture" }],
            },
            GetInputMute: { inputMuted: muted },
          }[requestType] || {};
        reply(7, {
          requestId,
          requestType,
          requestStatus: { result: true, code: 100 },
          responseData,
        });
      });
    });
    await obs.start(wss.address().port, "");
    assert.equal(obs.get().current, "Desk");
    await obs.run("scene", 1);
    await obs.run("mute", 0);
    await obs.run("record");
    await obs.run("stream");
    assert.equal(obs.get().current, "Main");
    assert(
      obs.get().recording && obs.get().streaming && obs.get().audio[0].muted,
    );
  },
);
test(
  "Input requires host approval, disconnect releases held keys",
  { timeout: 8000 },
  async (t) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pd-test-"));
    const calls = [];
    const win = {
      keys: {},
      sample: () => ({ cpu: 10, ram: 50, gpu: null }),
      tap: (k) => calls.push(k),
      release: () => calls.push("release"),
    };
    const svc = host({
      win,
      web: path.join(__dirname, "web"),
      configFile: path.join(dir, "profiles.json"),
      allowedIcons: [],
      notify: () => {},
      request: () => {},
    });
    t.after(() => {
      svc.close();
      fs.rmSync(path.join(dir, "profiles.json"), { force: true });
      fs.rmdirSync(dir);
    });
    const probe = require("node:net").createServer();
    probe.listen(0, "127.0.0.1");
    await once(probe, "listening");
    const port = probe.address().port;
    probe.close();
    await once(probe, "close");
    await svc.listen("127.0.0.1", port);
    const wait = async (fn) => {
      const end = Date.now() + 2500;
      while (!fn()) {
        if (Date.now() > end) throw Error(String(fn));
        await new Promise((r) => setTimeout(r, 15));
      }
    };
    await wait(() => svc.state().online);
    const origin = svc.state().url;
    assert.equal((await fetch(origin + "/desktop.js")).status, 404);
    const ws = new WebSocket(origin.replace("http", "ws") + "/link", {
      origin,
    });
    const local = pair();
    let chan,
      approved = false;
    ws.on("message", (buf, binary) => {
      if (!binary) {
        chan = channel(local, JSON.parse(buf).pub, false);
        return;
      }
      const data = chan.read(buf);
      if (data.challenge) {
        ws.send(chan.send({ ready: true }));
        ws.send(chan.send({ kind: "tap", key: "Enter" }));
      }
      if (data.approved) approved = true;
    });
    await once(ws, "open");
    ws.send(JSON.stringify({ pub: local.pub }));
    await wait(() => svc.state().request);
    assert(!calls.includes("Enter"));
    await svc.action("approve", "invalid");
    assert(!svc.state().device);
    await svc.action("approve", chan.code);
    await wait(() => approved);
    ws.send(chan.send({ kind: "tap", key: "Enter" }));
    await wait(() => calls.includes("Enter"));
    ws.close();
    await wait(() => !svc.state().device);
    assert.equal(calls.at(-1), "release");
  },
);
test("Media preview is scoped to the current phone and Media tab", () => {
  const sent = [],
    stops = [];
  const peer = { send: (x) => sent.push(x), ws: { bufferedAmount: 0 } };
  const media = require("./src/media.cjs").mediaSession(
    () => {},
    (emit) => ({
      stop: () => stops.push(1),
      seek: (revision, seconds) => emit({ revision, seconds }),
    }),
  );
  const frame = "data:image/jpeg;base64,AAAA";
  media.frame("", frame);
  assert.throws(() => media.seek(1, 20));
  media.select(peer, true);
  const first = media.id;
  media.select(peer, true);
  assert.equal(first, media.id);
  media.frame("wrong", frame);
  media.frame(first, "file:///private");
  media.frame(first, frame);
  media.seek(2, 30);
  media.select(peer, false);
  media.select(peer, true);
  assert.notEqual(media.id, first);
  media.frame(first, null);
  media.frame(media.id, null);
  media.stop();
  assert.deepEqual(stops, [1, 1]);
  assert.deepEqual(sent, [
    { preview: frame },
    { revision: 2, seconds: 30 },
    { preview: null },
  ]);
});
test("Media monitor clamps the playback position and rejects stale seeks", async (t) => {
  const { PassThrough } = require("node:stream");
  const proc = new (require("node:events").EventEmitter)();
  proc.stdin = new PassThrough();
  proc.stdout = new PassThrough();
  proc.kill = () => {};
  const media = require("./src/media.cjs").monitor(
    () => {},
    () => proc,
  );
  t.after(() => media.stop());
  const reply = () =>
    proc.stdout.write(
      JSON.stringify({ revision: 7, duration: 200, seekable: true }) + "\n",
    );
  assert.equal(proc.stdin.read().toString(), "poll\n");
  reply();
  assert.throws(() => media.seek(1, 20));
  assert.throws(() => media.seek(7, NaN));
  media.seek(7, 500);
  assert.equal(proc.stdin.read().toString(), "seek 7 200\n");
  media.seek(7, -3);
  reply();
  assert.equal(proc.stdin.read().toString(), "seek 7 0\n");
});
test("VLC preview requires desktop opt-in and stops between phones", () => {
  const sent = [],
    sessions = [];
  const fake = (emit) => {
    const job = {
      emit,
      stopped: false,
      stop() {
        this.stopped = true;
      },
    };
    sessions.push(job);
    return job;
  };
  const peer = { send: (x) => sent.push(x), ws: { bufferedAmount: 0 } };
  const media = require("./src/media.cjs").mediaSession(
    () => {},
    () => ({ stop() {} }),
    fake,
  );
  media.select(peer, true);
  assert.equal(sessions.length, 0);
  media.setAuto(true);
  assert.equal(sessions.length, 1);
  const first = sessions[0];
  first.emit("live", "video-a");
  assert.equal(sent.at(-1).preview, "video-a");
  media.frame(media.id, "data:image/jpeg;base64,AAAA");
  assert.equal(sent.at(-1).preview, "video-a");
  first.emit("waiting", null);
  assert.equal(sent.at(-1).preview, null);
  media.select(peer, false);
  assert.equal(first.stopped, true);
  media.select(peer, true);
  assert.equal(sessions.length, 2);
  const previous = sent.length;
  first.emit("live", "stale-image");
  assert.equal(sent.length, previous);
  sessions[1].emit("live", "video-b");
  media.setAuto(false);
  assert.equal(sessions[1].stopped, true);
  assert.equal(sent.at(-1).preview, null);
  assert.equal(media.status, "off");
  media.stop();
});
test("VLC helper clears frames on capture failure", () => {
  const { PassThrough } = require("node:stream");
  const proc = new (require("node:events").EventEmitter)();
  proc.stdin = new PassThrough();
  proc.stdout = new PassThrough();
  proc.kill = () => {};
  const events = [];
  const watcher = require("./src/vlc.cjs").watchVlc(
    (...e) => events.push(e),
    () => proc,
  );
  assert.equal(proc.stdin.read().toString(), "frame\n");
  proc.stdout.write("/9j/AAAA\n");
  assert.equal(events.at(-1)[0], "live");
  proc.emit("exit", 1);
  assert.deepEqual(events.at(-1), ["error", null]);
  watcher.stop();
});
