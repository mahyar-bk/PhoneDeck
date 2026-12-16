const { spawn } = require("node:child_process");
const path = require("node:path");
const { createInterface } = require("node:readline");
const { randomUUID } = require("node:crypto");

function monitor(
  emit,
  launch = () =>
    spawn(path.join(__dirname, "..", "Media.exe"), [], {
      windowsHide: true,
      stdio: ["pipe", "pipe", "ignore"],
    }),
) {
  const proc = launch();
  let closed = false,
    busy = false,
    pending,
    timeout,
    interval,
    last;
  function stop() {
    if (closed) return;
    closed = true;
    clearTimeout(timeout);
    clearInterval(interval);
    proc.stdin.end();
    proc.kill();
  }
  function fail() {
    if (!closed) emit({ media: { unavailable: true } });
    stop();
  }
  function send(line) {
    if (closed) return;
    if (busy) {
      if (line !== "poll") pending = line;
      return;
    }
    busy = true;
    timeout = setTimeout(fail, 9000);
    proc.stdin.write(line + "\n");
  }
  proc.once("error", fail);
  proc.once("exit", fail);
  proc.stdin.on("error", fail);
  createInterface({ input: proc.stdout }).on("line", (line) => {
    if (closed) return;
    clearTimeout(timeout);
    busy = false;
    try {
      const media = JSON.parse(line);
      last = media;
      emit({ media });
      if (media.rejected)
        emit({ error: "The player could not seek to that position." });
      if (pending) {
        const request = pending;
        pending = null;
        send(request);
      }
    } catch {
      fail();
    }
  });
  interval = setInterval(() => send("poll"), 1000);
  send("poll");
  return {
    stop,
    seek(rev, seconds) {
      if (
        closed ||
        !last?.seekable ||
        rev !== last.revision ||
        !Number.isFinite(seconds)
      )
        throw Error("Seeking unavailable for this track.");
      send("seek " + rev + " " + Math.max(0, Math.min(last.duration, seconds)));
    },
  };
}

// The desktop receives the session ID only while this phone is on Media.
// Reject frames from an old picker, even across a fast disconnect/reconnect.
function mediaSession(
  publish,
  create = monitor,
  capture = require("./vlc.cjs").watchVlc,
) {
  let auto = false,
    viewer,
    generation = 0,
    status = "off";
  function stopVideo() {
    generation++;
    viewer?.stop();
    viewer = null;
    status = auto ? "waiting" : "off";
  }
  function startVideo() {
    if (!auto || !peer || viewer) return;
    const run = ++generation;
    viewer = capture((next, image) => {
      if (run !== generation || !peer) return;
      const changed = status !== next;
      status = next;
      if (changed) {
        peer.send({ vlc: next, preview: null });
        publish();
      }
      if (image && peer.ws.bufferedAmount < 130000)
        peer.send({ preview: image });
    });
  }
  let watch,
    peer,
    id = "",
    lastFrame = 0;
  function stop() {
    id = "";
    stopVideo();
    watch?.stop();
    watch = null;
    peer = null;
  }
  function select(target, enabled) {
    if (!enabled) {
      stop();
      publish();
      return;
    }
    if (target === peer) return;
    stop();
    peer = target;
    id = randomUUID();
    const key = id;
    if (auto) {
      peer.send({ vlc: status });
      startVideo();
    }
    watch = create((data) => {
      if (id === key) target.send(data);
    });
    publish();
  }
  return {
    select,
    stop,
    get status() {
      return status;
    },
    setAuto(value) {
      if (value === auto) return;
      auto = value;
      stopVideo();
      peer?.send({ vlc: status, preview: null });
      startVideo();
    },
    get id() {
      return id;
    },
    seek(revision, value) {
      if (!watch) throw Error("Open Media first.");
      watch.seek(revision, value);
    },
    frame(key, image) {
      if (auto || !id || key !== id || !peer) return;
      if (image === null) {
        peer.send({ preview: null });
        return;
      }
      if (
        typeof image !== "string" ||
        image.length > 110000 ||
        !image.startsWith("data:image/jpeg;base64,") ||
        Date.now() - lastFrame < 120 ||
        peer.ws.bufferedAmount > 130000
      )
        return;
      lastFrame = Date.now();
      peer.send({ preview: image });
    },
  };
}
module.exports = { monitor, mediaSession };
