import {
  $,
  esc,
  i,
  brand,
  btn,
  badge,
  tile,
  close,
  modal,
  toast,
  meters,
} from "./ui";
import { pair, channel } from "./channel.cjs";
let ws,
  crypto,
  approved = false,
  mode = "deck",
  idx = 0,
  s,
  history = [],
  latency = 0,
  beat,
  obsAction;
const send = (obj) => {
  if (approved && ws?.readyState === 1) ws.send(crypto.send(obj));
};
const tap = (key) => send({ kind: "tap", key });
const mouse = (key, x = 0, y = 0) => send({ kind: "mouse", key, x, y });
function status(label, desc, code = "", retry = false) {
  $("#root").innerHTML =
    '<div class="linkscreen">' +
    brand +
    '<div class="orb">' +
    i(code ? "shield-check" : retry ? "wifi-off" : "wifi", 48) +
    "</div><h1>" +
    esc(label) +
    "</h1><p>" +
    esc(desc) +
    "</p>" +
    (code ? '<div class="code">' + code + "</div>" : "") +
    (retry
      ? btn("retry", "refresh-cw", "Try again", "primary")
      : '<span class="loading"></span>') +
    "</div>";
}
function connect() {
  const local = pair();
  let linked = false;
  approved = false;
  crypto = null;
  clearInterval(beat);
  status("Finding your PC", "Keep PhoneDeck open on Windows.");
  const socket = (ws = new WebSocket("ws://" + location.host + "/link"));
  socket.binaryType = "arraybuffer";
  socket.onopen = () =>
    socket.send(
      JSON.stringify({
        pub: local.pub,
        device:
          navigator.userAgent.match(/Android|iPhone|iPad/i)?.[0] || "Browser",
      }),
    );
  socket.onmessage = (e) => {
    try {
      if (!crypto) {
        const { pub } = JSON.parse(e.data);
        if (location.hash && location.hash.slice(1) !== pub) {
          socket.close(4004, "New pairing code");
          return;
        }
        crypto = channel(local, pub, false);
        return;
      }
      const data = crypto.read(e.data);
      if (data.challenge) {
        status(
          "Confirm on Windows",
          "Only approve if both screens display this code.",
          crypto.code,
        );
        socket.send(crypto.send({ ready: true }));
        return;
      }
      if (data.approved) {
        linked = approved = true;
        history = [];
        mode = "deck";
        idx = 0;
        beat = setInterval(() => send({ ping: Date.now() }), 1000);
      }
      if (!approved) return;
      if (data.pong) {
        latency = Date.now() - data.pong;
        if ($("#ping")) $("#ping").textContent = Math.max(1, latency) + " ms";
      }
      if (data.error) toast(data.error);
      if (data.metrics) {
        history.push(data.metrics);
        if (history.length > 60) history.shift();
        if ($("#metrics")) $("#metrics").innerHTML = meters(history, true);
      }
      if (data.state) {
        const change =
          !s || JSON.stringify(s.decks) !== JSON.stringify(data.state.decks);
        const obsChanged =
          mode === "obs" &&
          JSON.stringify(s?.obs) !== JSON.stringify(data.state.obs);
        s = data.state;
        if (change || data.approved || obsChanged) render();
      }
    } catch {
      socket.close(4005, "Invalid connection");
    }
  };
  socket.onclose = (e) => {
    if (ws !== socket) return;
    clearInterval(beat);
    approved = false;
    close();
    status(
      linked ? "Disconnected" : "Could not pair",
      {
        4001: "Pairing timed out. Please try again.",
        4002: "Another phone is paired or waiting for approval.",
        4003: "Your request was declined.",
        4004: "The QR code has changed. Scan the new code on your PC.",
      }[e.code] || "Check Wi-Fi and scan the current code on your PC.",
      "",
      true,
    );
  };
}
function head(name, more = "") {
  return (
    '<div class="row phonehead"><h1>' +
    esc(name) +
    '</h1><div class="grow"></div>' +
    more +
    "</div>"
  );
}
function deck() {
  idx = Math.min(idx, s.decks.length - 1);
  const d = s.decks[idx];
  return (
    '<div class="row phonehead"><button class="deckselect" data-act="profiles">' +
    esc(d.name) +
    i("chevron-down", 22) +
    '</button><span class="grow"></span><small>' +
    d.items.length +
    ' keys</small></div><div class="grid">' +
    d.items.map((t, n) => tile(t, n)).join("") +
    "</div>" +
    (!d.items.length ? "<p>Add keys in the Windows editor.</p>" : "")
  );
}
function pad() {
  return (
    head("Touchpad", btn("keyboard", "keyboard", "Keyboard", "compact")) +
    '<div class="track" id="track">' +
    i("touchpad", 44) +
    '<strong>Move with one finger</strong><small>Tap to click · Two fingers to scroll</small><small>Long press & move to drag</small></div><div class="row mousekeys">' +
    btn("left", "mouse", "Left click", "grow") +
    btn("right", "mouse", "Right click", "grow") +
    '</div><div class="quick">' +
    [
      "Esc",
      "Tab",
      "Ctrl+C",
      "Ctrl+V",
      "Enter",
      "Backspace",
      "Left",
      "Right",
      "Up",
      "Down",
    ]
      .map((k) => btn("tap:" + k, "", k === "Backspace" ? "⌫" : k))
      .join("") +
    "</div>"
  );
}
function media() {
  return (
    head("Media") +
    '<div class="player"><div class="vinyl"><div>' +
    i("music-2", 40) +
    '</div></div><h2>Windows audio</h2><p>Controls your active media session</p><div class="row playback">' +
    btn("tap:Previous", "skip-back", "", "ghost", "Previous") +
    btn("tap:PlayPause", "play", "", "primary", "Play or pause") +
    btn("tap:Next", "skip-forward", "", "ghost", "Next") +
    '</div><div class="row">' +
    btn("tap:VolumeDown", "volume-1", "", "grow", "Volume down") +
    btn("tap:Mute", "volume-x", "", "grow", "Mute") +
    btn("tap:VolumeUp", "volume-2", "", "grow", "Volume up") +
    "</div></div>"
  );
}
function gamepad() {
  const hold = (key, label = key, cls = "") =>
    '<button class="hold ' +
    cls +
    '" data-hold="' +
    key +
    '">' +
    label +
    "</button>";
  return (
    head("Gamepad", btn("full", "maximize", "", "ghost", "Fullscreen")) +
    '<div class="game"><div class="shoulders row">' +
    hold("L", "L") +
    '<div class="grow"></div>' +
    hold("R", "R") +
    '</div><div class="gamebody"><div id="stick"><div id="knob"></div></div><div class="abxy">' +
    ["Y", "X", "B", "A"]
      .map((k, j) => hold(k, k, ["peach", "blue", "pink", "lime"][j]))
      .join("") +
    '</div></div><div class="row center">' +
    hold("Menu", "Menu") +
    hold("Start", "Start") +
    "</div><p>Keyboard mode · A = " +
    esc(s.game.A) +
    " · B = " +
    esc(s.game.B) +
    " · X = " +
    esc(s.game.X) +
    " · Y = " +
    esc(s.game.Y) +
    "</p></div>"
  );
}
function slides() {
  return (
    head("Presentation") +
    '<div class="row">' +
    btn("tap:F5", "play", "Start", "grow") +
    btn("tap:Shift+F5", "projector", "From here", "grow") +
    '</div><div class="slidekeys">' +
    btn("tap:PageUp", "arrow-left", "Previous") +
    btn("tap:PageDown", "arrow-right", "Next", "primary") +
    '</div><div class="row">' +
    btn("tap:B", "moon", "Black", "grow") +
    btn("tap:W", "sun", "White", "grow") +
    btn("tap:Esc", "square", "Exit", "grow") +
    "</div><p>Focus PowerPoint on your PC before starting.</p>"
  );
}
function obs() {
  const o = s.obs;
  return (
    head("OBS Studio", badge(o.online, o.online ? "Online" : "Offline")) +
    (!o.online
      ? "<p>Connect OBS Studio from PhoneDeck on your PC first.</p>"
      : '<div class="row">' +
        btn(
          "ask:record",
          "circle-dot",
          o.recording ? "Stop recording" : "Record",
          o.recording ? "danger grow" : "grow",
        ) +
        btn(
          "ask:stream",
          "radio",
          o.streaming ? "End stream" : "Stream",
          o.streaming ? "danger grow" : "grow",
        ) +
        "</div><h3>Scenes</h3>" +
        (o.scenes || [])
          .map((scene, n) =>
            btn(
              "scene:" + n,
              "clapperboard",
              scene,
              o.current === scene ? "wide primary" : "wide",
            ),
          )
          .join("") +
        "<h3>Audio</h3>" +
        (o.audio || [])
          .map((item, n) =>
            btn(
              "mute:" + n,
              item.muted ? "mic-off" : "mic",
              item.name,
              item.muted ? "wide danger" : "wide",
            ),
          )
          .join(""))
  );
}
function more() {
  return (
    head("More") +
    [
      ["obs", "radio", "OBS Studio"],
      ["slides", "presentation", "Presentation"],
      ["stats", "activity", "System activity"],
      ["keyboard", "keyboard", "Keyboard"],
      ["full", "maximize", "Fullscreen"],
      ["bye", "unplug", "Disconnect"],
    ]
      .map(([a, b, c]) => btn(a, b, c, "wide moreitem"))
      .join("")
  );
}
function render() {
  release();
  const pages = {
    deck,
    pad,
    media,
    gamepad,
    slides,
    obs,
    more,
    stats: () =>
      head("System activity") +
      '<div id="metrics" class="meters large">' +
      meters(history, true) +
      "</div><p>" +
      esc(history.at(-1)?.model) +
      "</p>",
  };
  $("#root").innerHTML =
    '<header class="row">' +
    brand +
    '<div class="grow"></div>' +
    badge(true, "Connected") +
    '<span id="ping">' +
    (latency ? latency + " ms" : "—") +
    "</span></header><main>" +
    pages[mode]() +
    "</main><nav>" +
    [
      ["deck", "layout-grid", "Deck"],
      ["pad", "touchpad", "Touch"],
      ["media", "music-2", "Media"],
      ["gamepad", "gamepad-2", "Game"],
      ["more", "ellipsis", "More"],
    ]
      .map(([m, ic, label]) =>
        btn(
          "mode:" + m,
          ic,
          label,
          m === mode ||
            (m === "more" && ["obs", "stats", "slides"].includes(mode))
            ? "on"
            : "",
        ),
      )
      .join("") +
    "</nav>";
  if (mode === "pad") touchpad();
  if (mode === "gamepad") game();
}
function touchpad() {
  const pad = $("#track"),
    pointers = new Map();
  let start,
    drag = false,
    timer,
    scroll = false,
    last = 0,
    clickable = false;
  pad.onpointerdown = (e) => {
    pad.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, e);
    clearTimeout(timer);
    if (pointers.size === 1) {
      start = e;
      clickable = true;
      scroll = false;
      timer = setTimeout(() => {
        if (clickable) {
          drag = true;
          mouse("drag");
          pad.classList.add("dragging");
        }
      }, 420);
    } else {
      scroll = true;
      clickable = false;
      last = 0;
    }
  };
  pad.onpointermove = (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    pointers.set(e.pointerId, e);
    if (Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY) > 5) {
      clickable = false;
      clearTimeout(timer);
    }
    if (scroll) {
      if (pointers.size > 1) {
        last += e.clientY - prev.clientY;
        if (Math.abs(last) > 18) {
          mouse("scroll", 0, Math.sign(last) * 120);
          last = 0;
        }
      }
    } else
      mouse(
        "move",
        (e.clientX - prev.clientX) * 2,
        (e.clientY - prev.clientY) * 2,
      );
  };
  pad.onpointerup =
    pad.onpointercancel =
    pad.onlostpointercapture =
      (e) => {
        if (!pointers.delete(e.pointerId)) return;
        clearTimeout(timer);
        if (!pointers.size) {
          if (drag) {
            mouse("drop");
            drag = false;
            pad.classList.remove("dragging");
          } else if (clickable && e.type === "pointerup") mouse("click");
        }
      };
}
const held = new Set();
function hold(key, down) {
  if (held.has(key) === down) return;
  if (down) held.add(key);
  else held.delete(key);
  send({ kind: "game", key, down });
}
function release() {
  held.clear();
  send({ kind: "release" });
}
function game() {
  document.querySelectorAll("[data-hold]").forEach((el) => {
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      hold(el.dataset.hold, true);
      el.classList.add("pressed");
    };
    el.onpointerup =
      el.onlostpointercapture =
      el.onpointercancel =
        () => {
          hold(el.dataset.hold, false);
          el.classList.remove("pressed");
        };
  });
  const stick = $("#stick"),
    knob = $("#knob");
  let active = null;
  stick.onpointerdown = (e) => {
    if (active !== null) return;
    active = e.pointerId;
    stick.setPointerCapture(active);
    stick.onpointermove(e);
  };
  stick.onpointermove = (e) => {
    if (e.pointerId !== active) return;
    const r = stick.getBoundingClientRect(),
      x = e.clientX - r.left - r.width / 2,
      y = e.clientY - r.top - r.height / 2,
      k = Math.max(1, Math.hypot(x, y) / (r.width * 0.27));
    knob.style.transform = "translate(" + x / k + "px," + y / k + "px)";
    for (const [dir, delta] of Object.entries({
      up: -y,
      down: y,
      left: -x,
      right: x,
    }))
      hold(dir, delta / k > r.width * 0.1);
  };
  stick.onpointerup =
    stick.onlostpointercapture =
    stick.onpointercancel =
      (e) => {
        if (active !== e.pointerId) return;
        active = null;
        knob.style.transform = "";
        for (const k of ["up", "down", "left", "right"]) hold(k, false);
      };
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) release();
});
window.onpagehide = () => {
  release();
  ws.close();
};
window.onblur = release;
document.oncontextmenu = (e) => {
  if (!e.target.matches("textarea")) e.preventDefault();
};
document.onclick = (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const [a, b] = el.dataset.act.split(":");
  if (a === "retry") {
    connect();
    return;
  }
  if (!approved) return;
  navigator.vibrate?.(9);
  switch (a) {
    case "close":
      close();
      break;
    case "profiles":
      modal(
        "Choose profile",
        s.decks
          .map((d, n) =>
            btn(
              "choose:" + n,
              d.icon,
              d.name,
              n === idx ? "wide primary" : "wide",
            ),
          )
          .join(""),
      );
      break;
    case "choose":
      idx = +b;
      close();
      render();
      break;
    case "tile":
      send({ kind: "tile", deck: idx, index: +b });
      break;
    case "mode":
      mode = b;
      render();
      break;
    case "slides":
    case "stats":
    case "obs":
      mode = a;
      render();
      break;
    case "tap":
      tap(b);
      break;
    case "keyboard":
      modal(
        "Type on PC",
        '<textarea id="typing" maxlength="500" placeholder="Type here, then tap Send" rows="4"></textarea><p>Focus a text field on Windows. Do not send passwords.</p><div class="row">' +
          btn("tap:Backspace", "", "⌫", "grow") +
          btn("tap:Enter", "", "Enter", "grow") +
          btn("text", "send", "Send", "primary grow") +
          '</div><div class="quick extra">' +
          [
            "Esc",
            "Tab",
            "Home",
            "End",
            "Delete",
            "Ctrl+A",
            "Ctrl+Z",
            "Ctrl+C",
            "Ctrl+V",
            "Space",
            "Left",
            "Right",
            "Up",
            "Down",
            "PageUp",
            "PageDown",
            ...Array.from({ length: 12 }, (_, i) => "F" + (i + 1)),
          ]
            .map((k) => btn("tap:" + k, "", k))
            .join("") +
          "</div>",
      );
      $("#typing").focus();
      break;
    case "text":
      send({ kind: "text", key: $("#typing").value });
      $("#typing").value = "";
      break;
    case "right":
    case "left":
      mouse(a === "left" ? "click" : "right");
      break;
    case "scene":
    case "mute":
      send({ kind: "obs", key: a, index: +b });
      break;
    case "ask":
      obsAction = b;
      modal(
        el.innerText + "?",
        "<p>Confirm this action in OBS Studio.</p>" +
          btn("confirm", "check", "Confirm", "primary wide"),
      );
      break;
    case "confirm":
      close();
      send({ kind: "obs", key: obsAction });
      break;
    case "bye":
      ws.close();
      break;
    case "full":
      if (document.fullscreenElement) document.exitFullscreen();
      else if (document.documentElement.requestFullscreen)
        document.documentElement
          .requestFullscreen()
          .catch(() => toast("Fullscreen unavailable"));
      else toast("Use Add to Home Screen for fullscreen");
      break;
  }
};
connect();
