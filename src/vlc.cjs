const { spawn } = require("node:child_process");
const path = require("node:path");
const { createInterface } = require("node:readline");

// Request one frame at a time. Never queue work behind a slow GPU.
function watchVlc(
  emit,
  launch = () =>
    spawn(path.join(__dirname, "..", "VlcPreview.exe"), [], {
      windowsHide: true,
      stdio: ["pipe", "pipe", "ignore"],
    }),
) {
  const proc = launch();
  let closed = false,
    timer,
    deadline,
    skips = 0;
  function stop() {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    clearTimeout(deadline);
    proc.stdin.end();
    proc.kill();
  }
  function fail() {
    if (!closed) emit("error", null);
    stop();
  }
  function poll() {
    if (closed) return;
    deadline = setTimeout(fail, 6000);
    proc.stdin.write("frame\n");
  }
  proc.once("error", fail);
  proc.once("exit", fail);
  proc.stdin.on("error", fail);
  createInterface({ input: proc.stdout }).on("line", (line) => {
    if (closed) return;
    clearTimeout(deadline);
    let delay = 210;
    if (line.startsWith("/9j/") && line.length < 109500) {
      skips = 0;
      emit("live", "data:image/jpeg;base64," + line);
    } else if (line === "skip") {
      if (++skips === 16) emit("waiting", null);
    } else {
      skips = 0;
      emit(line === "error" ? "error" : "waiting", null);
      delay = line === "error" ? 4000 : line === "resize" ? 350 : 950;
    }
    if (!closed) timer = setTimeout(poll, delay);
  });
  poll();
  return { stop };
}
module.exports = { watchVlc };
