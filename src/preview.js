import { btn, toast, i } from "./ui";
let active, requested;
export function previewPanel(id) {
  return (
    '<section class="card narrow"><div class="row">' +
    i("video", 26) +
    "<h2>Video preview</h2></div><p>Share a player window or browser tab with the paired phone. Everything visible in that window will appear on the phone. Audio stays on the PC.</p>" +
    (active
      ? '<p class="liveNote">● Sharing with your phone</p>' +
        btn("stopPreview", "square", "Stop sharing", "wide")
      : id
        ? btn("startPreview", "video", "Choose a window or tab", "wide primary")
        : "<p>Open Media on the paired phone to enable preview.</p>") +
    "<p>Leaving Media or disconnecting stops sharing. Protected videos may appear black. Some players only provide artwork or basic playback controls.</p></section>"
  );
}
export function stopPreview() {
  requested = null;
  if (!active) return;
  const { stream, video, timer, id } = active;
  active = null;
  clearInterval(timer);
  stream.getTracks().forEach((t) => t.stop());
  video.srcObject = null;
  window.deckHost.action("preview", { id, image: null }).catch(() => {});
}
export function syncPreview(id) {
  if ((active && active.id !== id) || (requested && requested !== id))
    stopPreview();
}
export async function startPreview(id, render) {
  if (!id || active || requested) return;
  requested = id;
  let stream;
  try {
    stream = await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: { ideal: 6, max: 8 }, width: { ideal: 960 } },
      audio: false,
      monitorTypeSurfaces: "exclude",
      surfaceSwitching: "exclude",
      selfBrowserSurface: "exclude",
    });
    if (requested !== id) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }
    const track = stream.getVideoTracks()[0];
    if (!["browser", "window"].includes(track.getSettings().displaySurface))
      throw Error("Choose a window or tab.");
    const video = document.createElement("video"),
      canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { alpha: false });
    video.muted = true;
    video.srcObject = stream;
    active = { id, video, stream };
    track.onended = () => {
      if (active?.stream === stream) {
        stopPreview();
        render();
      }
    };
    await video.play();
    if (active?.stream !== stream) return;
    let busy = false;
    active.timer = setInterval(async () => {
      if (
        busy ||
        video.readyState < 2 ||
        !video.videoWidth ||
        !video.videoHeight
      )
        return;
      busy = true;
      try {
        const scale = Math.min(
          1,
          640 / video.videoWidth,
          400 / video.videoHeight,
        );
        canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
        canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        let image = canvas.toDataURL("image/jpeg", 0.65);
        if (image.length > 110000) image = canvas.toDataURL("image/jpeg", 0.37);
        await window.deckHost.action("preview", { id, image });
      } catch {
        if (active?.stream === stream) {
          stopPreview();
          render();
        }
      } finally {
        busy = false;
      }
    }, 180);
    render();
  } catch (e) {
    stream?.getTracks().forEach((t) => t.stop());
    if (active?.stream === stream && active) stopPreview();
    if (e.name !== "NotAllowedError")
      toast("Could not share. Choose a player window or browser tab.");
  } finally {
    if (requested === id) requested = null;
  }
}
window.addEventListener("pagehide", stopPreview);
window.addEventListener("studioClosed", stopPreview);
