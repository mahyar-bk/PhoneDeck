import { $, i, btn } from "./ui";
let vlc = "off",
  track = {},
  art = "",
  frame = "",
  dragging = false,
  send;
function clock(time) {
  const t = Math.floor(Math.max(0, time || 0)),
    pad = (n) => String(n).padStart(2, "0");
  return (
    (t >= 3600
      ? Math.floor(t / 3600) + ":" + pad(Math.floor(t / 60) % 60)
      : Math.floor(t / 60)) +
    ":" +
    pad(t % 60)
  );
}
export function player() {
  return (
    '<div class="player"><div class="art"><div class="vinyl"><div>' +
    i("music-2", 40) +
    '</div></div><img id="artwork" hidden alt="Current media"><span id="live" hidden>● LIVE</span></div><section class="trackPanel"><small id="source">WINDOWS AUDIO</small><h2 id="trackTitle" dir="auto">Now playing</h2><p id="byline" dir="auto">Looking for a player…</p><div class="scrub"><input id="seek" aria-label="Playback position" type="range" min="0" max="1" value="0" step="0.1" disabled><div class="row"><span id="elapsed">0:00</span><span class="grow"></span><span id="duration">–:–</span></div></div><div class="row playback">' +
    btn("tap:Previous", "skip-back", "", "ghost", "Previous") +
    btn("jump:-10", "", "−10", "ghost jump", "Back 10 seconds") +
    btn("tap:PlayPause", "play", "", "primary", "Play or pause") +
    btn("jump:10", "", "+10", "ghost jump", "Forward 10 seconds") +
    btn("tap:Next", "skip-forward", "", "ghost", "Next") +
    '</div><div class="row">' +
    btn("tap:VolumeDown", "volume-1", "", "grow", "Volume down") +
    btn("tap:Mute", "volume-x", "", "grow", "Mute") +
    btn("tap:VolumeUp", "volume-2", "", "grow", "Volume up") +
    '</div><p id="videoHint"></p></section></div>'
  );
}
export function resetPlayer() {
  vlc = "off";
  track = {};
  frame = art = "";
  dragging = false;
}
export function mountPlayer(transmit) {
  send = transmit;
  const slider = $("#seek");
  dragging = false;
  slider.oninput = () => {
    dragging = true;
    paintTime(+slider.value);
  };
  slider.onchange = () => {
    dragging = false;
    seek(+slider.value);
  };
  slider.onpointercancel = slider.onblur = () => {
    dragging = false;
  };
  update({});
}
function seek(seconds) {
  if (!track.seekable) return;
  track.position = Math.max(0, Math.min(seconds, track.duration));
  send({ kind: "seek", revision: track.revision, seconds: track.position });
  paintTime(track.position);
}
export function jump(seconds) {
  seek(track.position + seconds);
}
function paintTime(value) {
  const slider = $("#seek");
  slider.value = value || 0;
  slider.style.setProperty(
    "--progress",
    (100 * (value || 0)) / (track.duration || 1) + "%",
  );
  $("#elapsed").textContent = clock(value);
}
export function update(data) {
  if (!$("#seek") || document.hidden) return;
  if (data.media) {
    const next = data.media;
    if (next.revision !== track.revision) {
      art = "";
      dragging = false;
    }
    if (next.cover != null)
      art = next.cover ? "data:image/jpeg;base64," + next.cover : "";
    track = next;
  }
  if (data.vlc) vlc = data.vlc;
  if ("preview" in data) frame = data.preview || "";
  const image = $("#artwork"),
    url = frame || art;
  if (url && image.getAttribute("src") !== url) image.src = url;
  if (!url) image.removeAttribute("src");
  image.hidden = !url;
  $(".vinyl").hidden = !!url;
  $(".art").classList.toggle("movie", !!frame || !!track.video);
  $("#live").hidden = !frame;
  $("#videoHint").textContent = frame
    ? vlc === "live"
      ? "VLC live · Audio on PC"
      : "Live preview · Audio on PC"
    : vlc === "error"
      ? "VLC preview unavailable. Check PhoneDeck on Windows."
      : vlc !== "off"
        ? "Auto-preview on · Open one VLC video and keep its window visible."
        : "Open Media on Windows to enable VLC auto-preview or share a window.";
  if (!data.media && "preview" in data) return;
  const app = (track.source || "Windows audio")
    .split("!")
    .pop()
    .split("\\")
    .pop()
    .replace(/\.exe$/i, "");
  $("#source").textContent = (track.playing ? "▶  " : "") + app;
  $("#trackTitle").textContent =
    track.title ||
    (track.idle
      ? "Nothing playing"
      : track.unavailable
        ? "Windows audio"
        : "Now playing");
  $("#byline").textContent =
    [
      ...new Set([track.artist, track.album, track.subtitle].filter(Boolean)),
    ].join(" · ") ||
    (track.idle
      ? "Start playback on your PC"
      : track.unavailable
        ? "Player details unavailable · Basic controls still work"
        : track.video
          ? "Video"
          : "");
  const slider = $("#seek");
  slider.disabled = !track.seekable;
  slider.max = track.duration || 1;
  for (const el of document.querySelectorAll(".jump"))
    el.disabled = !track.seekable;
  $("#duration").textContent = track.duration ? clock(track.duration) : "–:–";
  if (!dragging) paintTime(track.position);
  $('[data-act="tap:PlayPause"]').innerHTML = i(
    track.playing ? "pause" : "play",
  );
}
