const os = require("node:os"),
  fs = require("node:fs"),
  path = require("node:path"),
  http = require("node:http");
const { WebSocketServer } = require("ws"),
  qr = require("qrcode");
const { pair, channel } = require("./channel.cjs"),
  { game, defaults, colors } = require("./decks.cjs");
const privateIp = (ip) =>
  /^(?:10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|127\.)/.test(ip);
function interfaces() {
  const all = Object.entries(os.networkInterfaces()).flatMap(([name, items]) =>
    items
      .filter((i) => i.family === "IPv4" && privateIp(i.address))
      .map((i) => ({ ip: i.address, name })),
  );
  const score = (a) =>
    a.ip.startsWith("127.")
      ? 9
      : /wi-?fi|wlan/i.test(a.name)
        ? 0
        : /virtual|vmware|vpn|vbox/i.test(a.name) || a.ip === "192.168.56.1"
          ? 5
          : 1;
  return all.sort((a, b) => score(a) - score(b));
}
const controls = [
  ...Array.from({ length: 12 }, (_, i) => "F" + (i + 1)),
  "Left",
  "Right",
  "Up",
  "Down",
  "Backspace",
  "Enter",
  "Space",
  "Tab",
  "Esc",
  "Ctrl+C",
  "Ctrl+V",
  "Ctrl+A",
  "Ctrl+Z",
  "Delete",
  "Previous",
  "Next",
  "PlayPause",
  "VolumeDown",
  "VolumeUp",
  "Mute",
  "F5",
  "Shift+F5",
  "PageUp",
  "PageDown",
  "B",
  "W",
  "Home",
  "End",
];
function host({ win, configFile, web, notify, request, allowedIcons }) {
  let config = {
    decks: structuredClone(defaults),
    game: { ...game },
    speed: 1,
    port: 47831,
  };
  try {
    Object.assign(config, JSON.parse(fs.readFileSync(configFile, "utf8")));
  } catch {}
  const { keys } = win;
  let current = null,
    pending = null,
    server = null,
    sockets = null,
    qrData = "",
    url = "",
    failure = "",
    metrics = win.sample(),
    online = false;
  let identity = pair(),
    ip =
      interfaces().find((i) => i.ip === config.ip)?.ip || interfaces()[0]?.ip;
  const history = [metrics],
    studio = require("./obs.cjs")(() => publish());
  const media = require("./media.cjs").mediaSession(update);
  media.setAuto(config.autoVlc === true);
  const remote = () => ({
    decks: config.decks,
    game: config.game,
    speed: config.speed,
    obs: studio.get(),
  });
  const state = () => ({
    ...remote(),
    ip,
    nets: interfaces(),
    keys: Object.keys(keys),
    history,
    metrics,
    url,
    qrData,
    online,
    failure,
    port: config.port,
    pc: os.hostname(),
    device: current?.label,
    mediaId: media.id,
    vlc: media.status,
    request: pending && { code: pending.crypto.code, label: pending.label },
  });
  function update() {
    notify(state());
  }
  function publish() {
    current?.send({ state: remote() });
    update();
  }
  function persist() {
    fs.writeFileSync(configFile, JSON.stringify(config));
    publish();
  }
  function disconnect() {
    media.stop();
    if (current) {
      current.ws.terminate();
      current = null;
    }
    if (pending) {
      pending.ws.terminate();
      pending = null;
    }
    win.release();
    update();
  }
  function decide(accept) {
    const p = pending;
    if (!p) return;
    pending = null;
    if (!accept || p.ws.readyState !== 1) {
      p.ws.close(4003, "Declined");
      update();
      return;
    }
    current = p;
    p.last = Date.now();
    p.send({ approved: true, state: remote(), metrics });
    update();
  }
  async function command(data) {
    const { kind, key, x, y, index, deck } = data;
    const clamp = (v) => Math.max(-1000, Math.min(1000, Math.round(v || 0)));
    if (kind === "media") return media.select(current, key === true);
    if (kind === "seek") return media.seek(data.revision, data.seconds);
    if (kind === "tile" && Number.isInteger(deck) && Number.isInteger(index)) {
      const item = config.decks[deck]?.items[index];
      if (item) win.tap(item.chord);
    } else if (kind === "tap" && controls.includes(key)) win.tap(key);
    else if (kind === "text" && typeof key === "string" && key.length <= 500)
      win.typeText(key);
    else if (
      kind === "game" &&
      Object.hasOwn(game, key) &&
      typeof data.down === "boolean"
    )
      win.hold(config.game[key], data.down);
    else if (kind === "release") win.release();
    else if (kind === "mouse" && Number.isFinite(x) && Number.isFinite(y)) {
      if (key === "move")
        win.mouse(key, clamp(x * config.speed), clamp(y * config.speed));
      else if (key === "scroll") win.mouse(key, 0, clamp(y));
      else if (key === "click" || key === "right") {
        const b = key === "click" ? "left" : "right";
        win.mouse(b);
        win.mouse(b + "Up");
      } else if (key === "drag" || key === "drop")
        win.mouse(key === "drag" ? "left" : "leftUp");
    } else if (kind === "obs") await studio.run(key, index);
  }
  function attach(ws, req) {
    const peer = {
      ws,
      label: req.socket.remoteAddress,
      crypto: null,
      last: Date.now(),
      send: (obj) => {
        if (ws.readyState === 1) ws.send(peer.crypto.send(obj));
      },
    };
    let ticks = 0,
      stamp = Date.now();
    const timeout = setTimeout(() => {
      if (current !== peer) ws.close(4001, "Expired");
    }, 45000);
    timeout.unref();
    ws.on("error", () => ws.terminate());
    ws.on("close", () => {
      clearTimeout(timeout);
      if (pending === peer) {
        pending = null;
        update();
      }
      if (current === peer) {
        media.stop();
        current = null;
        win.release();
        update();
      }
    });
    ws.on("message", (buf, binary) => {
      try {
        if (Date.now() - stamp >= 1000) {
          stamp = Date.now();
          ticks = 0;
        }
        if (++ticks > 220) throw Error();
        if (!peer.crypto) {
          if (binary || pending || current) {
            ws.close(4002, "Busy");
            return;
          }
          const { pub, device } = JSON.parse(buf.toString());
          peer.label =
            (["iPhone", "Android", "iPad", "Browser"].includes(device)
              ? device
              : "Phone") +
            " · " +
            peer.label;
          peer.crypto = channel(identity, pub, true);
          ws.send(JSON.stringify({ pub: identity.pub }));
          peer.send({ challenge: true });
          return;
        }
        if (!binary) throw Error();
        const data = peer.crypto.read(buf);
        if (data.ready && !current && !pending) {
          pending = peer;
          update();
          request();
          return;
        }
        if (peer !== current) return;
        peer.last = Date.now();
        if (data.ping) {
          peer.send({ pong: data.ping });
          return;
        }
        command(data).catch((e) =>
          peer.send({
            error: String(e.message || "Action failed").slice(0, 120),
          }),
        );
      } catch {
        ws.terminate();
      }
    });
  }
  function stop() {
    disconnect();
    for (const ws of sockets?.clients || []) ws.terminate();
    sockets?.close();
    server?.close();
    server?.closeAllConnections();
    server = null;
    sockets = null;
    online = false;
    url = qrData = "";
    update();
  }
  async function listen(address = ip, port = config.port) {
    if (
      !interfaces().some((n) => n.ip === address) ||
      !Number.isInteger(port) ||
      port < 1024 ||
      port > 65535
    )
      throw Error("Select a local address and port 1024–65535.");
    stop();
    ip = address;
    identity = pair();
    config.ip = ip;
    config.port = port;
    failure = "";
    const origin = "http://" + ip + ":" + port;
    const ok = (req) =>
      req.headers.host === ip + ":" + port &&
      privateIp(req.socket.remoteAddress);
    const files = {
      "/icon.png": ["icon.png", "image/png"],
      "/": ["phone.html", "text/html; charset=utf-8"],
      "/phone.js": ["phone.js", "text/javascript"],
      "/app.css": ["app.css", "text/css"],
      "/inter.woff2": ["inter.woff2", "font/woff2"],
    };
    const httpd = (server = http.createServer((req, res) => {
      const entry = files[req.url];
      if (!ok(req) || req.method !== "GET" || !Object.hasOwn(files, req.url)) {
        res.writeHead(404);
        res.end();
        return;
      }
      res.writeHead(200, {
        "Content-Type": entry[1],
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
        "Content-Security-Policy":
          "default-src 'self'; connect-src ws://" +
          ip +
          ":" +
          port +
          "; img-src 'self' data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      });
      res.end(fs.readFileSync(path.join(web, entry[0])));
    }));
    httpd.maxConnections = 20;
    const wss = (sockets = new WebSocketServer({
      noServer: true,
      maxPayload: 4096,
      perMessageDeflate: false,
    }));
    httpd.on("upgrade", (req, s, head) => {
      if (
        !ok(req) ||
        req.url !== "/link" ||
        req.headers.origin !== origin ||
        wss.clients.size >= 6
      ) {
        s.destroy();
        return;
      }
      wss.handleUpgrade(req, s, head, (ws) => attach(ws, req));
    });
    httpd.on("error", (e) => {
      if (server === httpd) {
        failure =
          e.code === "EADDRINUSE"
            ? "Port in use. Choose another in Settings."
            : "Cannot open this adapter. Check your network.";
        online = false;
        update();
      }
    });
    httpd.listen(port, ip, async () => {
      const code = await qr.toDataURL(origin + "/#" + identity.pub, {
        margin: 2,
        width: 360,
        errorCorrectionLevel: "M",
      });
      if (httpd !== server) return;
      url = origin;
      qrData = code;
      online = true;
      persist();
    });
  }
  const timer = setInterval(() => {
    if (current && Date.now() - current.last > 4500) disconnect();
    metrics = win.sample();
    history.push(metrics);
    if (history.length > 60) history.shift();
    current?.send({ metrics });
    update();
    studio.poll();
  }, 1000);
  async function action(type, v) {
    if (type === "approve" || type === "decline") {
      if (pending?.crypto.code === v) decide(type === "approve");
      return;
    }
    if (type === "autoVlc" && typeof v === "boolean") {
      config.autoVlc = v;
      media.setAuto(v);
      persist();
      return;
    }
    if (type === "preview") return media.frame(v?.id, v?.image);
    if (type === "disconnect") return disconnect();
    if (type === "start") return listen(v.ip, v.port);
    if (type === "stop") return stop();
    if (type === "obsDisconnect") return studio.stop();
    if (
      type === "obsConnect" &&
      Number.isInteger(v.port) &&
      v.port > 0 &&
      v.port <= 65535
    )
      return studio.start(v.port, v.password);
    if (type === "speed" && Number.isFinite(v))
      config.speed = Math.max(0.4, Math.min(3, v));
    else if (
      type === "game" &&
      Object.hasOwn(game, v.name) &&
      Object.hasOwn(keys, v.key)
    ) {
      win.release();
      config.game[v.name] = v.key;
    } else if (
      type === "decks" &&
      Array.isArray(v) &&
      v.length >= 1 &&
      v.length <= 16
    ) {
      config.decks = v.map((d) => {
        if (!Array.isArray(d.items) || d.items.length > 24 || !d.name.trim())
          throw Error("Invalid profile");
        return {
          name: d.name.trim().slice(0, 24),
          icon: allowedIcons.includes(d.icon) ? d.icon : "layout-grid",
          items: d.items.map((t) => {
            win.parse(t.chord);
            if (
              !t.name.trim() ||
              !colors.includes(t.color) ||
              !allowedIcons.includes(t.icon)
            )
              throw Error("Choose a label, color and icon");
            return {
              name: t.name.trim().slice(0, 22),
              icon: t.icon,
              chord: t.chord,
              color: t.color,
            };
          }),
        };
      });
    } else throw Error("Invalid setting");
    persist();
  }
  return {
    state,
    action,
    listen,
    disconnect,
    close() {
      clearInterval(timer);
      stop();
      studio.stop();
    },
  };
}
module.exports = { host, interfaces };
