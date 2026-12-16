const { OBSWebSocket } = require("obs-websocket-js/json");
function studio(changed) {
  let obs,
    state = { online: false },
    polling = false;
  const stop = () => {
    const old = obs;
    obs = null;
    old?.disconnect().catch(() => {});
    state = { online: false };
    changed();
  };
  async function poll() {
    if (!obs || polling || !state.online) return;
    const client = obs;
    polling = true;
    try {
      const [list, rec, stream, inputs] = await Promise.all(
        [
          "GetSceneList",
          "GetRecordStatus",
          "GetStreamStatus",
          "GetInputList",
        ].map((cmd) => client.call(cmd)),
      );
      const names = inputs.inputs
        .filter(
          (i) =>
            i.inputKind?.includes("capture") || i.inputKind?.includes("audio"),
        )
        .slice(0, 12);
      const audio = await Promise.all(
        names.map(async (i) => {
          try {
            return {
              name: i.inputName,
              muted: (
                await client.call("GetInputMute", { inputName: i.inputName })
              ).inputMuted,
            };
          } catch {
            return null;
          }
        }),
      );
      if (client !== obs) return;
      state = {
        online: true,
        current: list.currentProgramSceneName,
        scenes: list.scenes.map((s) => s.sceneName),
        recording: rec.outputActive,
        streaming: stream.outputActive,
        audio: audio.filter(Boolean),
      };
      changed();
    } catch {
    } finally {
      polling = false;
    }
  }
  async function start(port, password) {
    stop();
    const client = (obs = new OBSWebSocket());
    client.on("ConnectionClosed", () => {
      if (client === obs) {
        state = { online: false };
        changed();
      }
    });
    let timer;
    try {
      await Promise.race([
        client.connect("ws://127.0.0.1:" + port, password),
        new Promise((_, reject) => {
          timer = setTimeout(reject, 6000);
        }),
      ]);
      if (obs !== client) return;
      state = { online: true };
      await poll();
    } catch {
      if (client === obs) stop();
      throw Error(
        "OBS unavailable. Check WebSocket server, port and password.",
      );
    } finally {
      clearTimeout(timer);
    }
  }
  async function run(action, n) {
    if (!state.online) throw Error("Connect OBS on Windows first.");
    if (action === "scene" && Number.isInteger(n) && state.scenes?.[n])
      await obs.call("SetCurrentProgramScene", { sceneName: state.scenes[n] });
    else if (action === "mute" && Number.isInteger(n) && state.audio?.[n])
      await obs.call("ToggleInputMute", { inputName: state.audio[n].name });
    else if (action === "record") await obs.call("ToggleRecord");
    else if (action === "stream") await obs.call("ToggleStream");
    else throw Error("Unsupported OBS action");
    await poll();
  }
  return { get: () => state, stop, start, poll, run };
}
module.exports = studio;
