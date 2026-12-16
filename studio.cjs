const fs = require("node:fs"),
  path = require("node:path"),
  http = require("node:http"),
  crypto = require("node:crypto");
const { WebSocketServer } = require("ws");
const { host } = require("./src/host.cjs");
const win = require("./src/windows.cjs");
const web = path.join(__dirname, "web");
function start(dir, launch, device = win) {
  fs.mkdirSync(dir, { recursive: true });
  let studio,
    port,
    closing = false,
    expiry;
  const key = crypto.randomBytes(32).toString("hex");
  const root = http.createServer((req, res) => {
    const paths = {
      "/": ["desktop.html", "text/html; charset=utf-8"],
      "/desktop.js": ["desktop.js", "text/javascript"],
      "/app.css": ["app.css", "text/css"],
      "/icon.png": ["icon.png", "image/png"],
      "/inter.woff2": ["inter.woff2", "font/woff2"],
    };
    if (
      req.headers.host !== "127.0.0.1:" + port ||
      !Object.hasOwn(paths, req.url) ||
      req.method !== "GET"
    ) {
      res.writeHead(404);
      res.end();
      return;
    }
    const [file, mime] = paths[req.url];
    res.writeHead(200, {
      "Content-Type": mime,
      "Cache-Control": "no-store",
      "Content-Security-Policy":
        "default-src 'self'; connect-src ws://127.0.0.1:" +
        port +
        "; img-src 'self' data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      "Referrer-Policy": "no-referrer",
    });
    res.end(fs.readFileSync(path.join(web, file)));
  });
  const clients = new WebSocketServer({ noServer: true, maxPayload: 128000 });
  root.on("upgrade", (req, s, head) => {
    if (
      req.headers.host !== "127.0.0.1:" + port ||
      req.headers.origin !== "http://127.0.0.1:" + port ||
      req.url !== "/studio" ||
      clients.clients.size >= 4
    ) {
      s.destroy();
      return;
    }
    clients.handleUpgrade(req, s, head, attach);
  });
  const service = host({
    win: device,
    configFile: path.join(dir, "profiles.json"),
    web,
    allowedIcons: Object.keys(
      JSON.parse(fs.readFileSync(path.join(web, "icons.json"))),
    ),
    notify: (status) => {
      if (studio?.readyState === 1) studio.send(JSON.stringify({ status }));
    },
    request: () => {
      if (process.env.PHONEDECK_LAUNCHER) console.log("PAIR");
    },
  });
  let first = true;
  function attach(ws) {
    const timer = setTimeout(() => {
      if (studio !== ws) ws.terminate();
    }, 3500);
    timer.unref();
    ws.on("error", () => ws.terminate());
    ws.on("message", async (buf) => {
      let msg;
      try {
        msg = JSON.parse(buf);
      } catch {
        ws.terminate();
        return;
      }
      if (!msg || typeof msg !== "object") {
        ws.terminate();
        return;
      }
      if (studio !== ws) {
        if (studio || msg.key !== key) {
          ws.terminate();
          return;
        }
        studio = ws;
        clearTimeout(expiry);
        if (first) {
          first = false;
          await service.listen().catch(() => {});
        }
        ws.send(JSON.stringify({ status: service.state() }));
        return;
      }
      const { type, data, id } = msg;
      try {
        await service.action(type, data);
        ws.send(JSON.stringify({ id }));
      } catch (e) {
        ws.send(JSON.stringify({ id, error: e.message }));
      }
    });
    ws.on("close", () => {
      if (ws === studio && !closing) {
        studio = null;
        service.disconnect();
        expiry = setTimeout(close, 4500);
      }
    });
  }
  function close() {
    if (closing) return;
    closing = true;
    clearTimeout(expiry);
    service.close();
    for (const ws of clients.clients) ws.terminate();
    clients.close();
    root.close();
    root.closeAllConnections();
    if (process.env.PHONEDECK_LAUNCHER) process.exit(0);
  }
  expiry = setTimeout(close, 45000);
  root.listen(0, "127.0.0.1", () => {
    port = root.address().port;
    launch("http://127.0.0.1:" + port + "/#" + key);
  });
  return { close, service };
}
module.exports = { start };
if (require.main === module) {
  const h = start(path.join(process.env.LOCALAPPDATA, "PhoneDeck"), (url) =>
    console.log(url),
  );
  if (process.env.PHONEDECK_LAUNCHER) {
    require("readline")
      .createInterface({ input: process.stdin })
      .on("line", (line) => {
        if (line === "DROP") h.service.disconnect();
        if (line === "EXIT") h.close();
      })
      .on("close", h.close);
  }
  process.on("SIGINT", h.close);
  process.on("exit", () => win.release());
}
