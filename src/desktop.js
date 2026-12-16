import "./bridge";
import {
  previewPanel,
  startPreview,
  stopPreview,
  syncPreview,
} from "./preview";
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
  icons,
} from "./ui";
import { defaults, colors, game } from "./decks.cjs";
const api = window.deckHost;
let s,
  tab = "editor",
  idx = 0,
  signature = "",
  drag = -1,
  code = "",
  draft,
  editing;
const action = (a, v) =>
  api
    .action(a, v)
    .then(() => true)
    .catch((e) => {
      toast(e.message.split("Error: ").at(-1));
      return false;
    });
const option = (v, text, selected) =>
  '<option value="' +
  esc(v) +
  '" ' +
  (selected ? "selected" : "") +
  ">" +
  esc(text) +
  "</option>";
const title = (t, desc) => "<h2>" + esc(t) + "</h2><p>" + esc(desc) + "</p>";
const network = () =>
  '<label>Network adapter<select id="net">' +
  s.nets
    .map((n) => option(n.ip, n.name + " · " + n.ip, n.ip === s.ip))
    .join("") +
  '</select></label><label>Port<input type="number" id="port" min="1024" max="65535" value="' +
  s.port +
  '"></label>';
const nav = (a, ic, t, on) => btn(a, ic, t, on ? "nav selected" : "nav");
function pairing() {
  return (
    '<section class="pair card"><div class="row"><h2>' +
    (s.device ? "Connected device" : "Pair your phone") +
    '</h2><div class="grow"></div>' +
    i(s.device ? "shield-check" : "qr-code", 19) +
    "</div>" +
    (s.device
      ? '<div class="device-art">' +
        i("smartphone", 72) +
        badge(true, "Connected") +
        "</div><h3>" +
        esc(s.device) +
        "</h3><p>Keep this window running. Use Ctrl + Alt + Shift + F12 to disconnect.</p>" +
        btn("disconnect", "unplug", "Disconnect", "wide danger")
      : !s.online
        ? '<div class="device-art">' +
          i("wifi-off", 60) +
          "</div><p>" +
          esc(s.failure || "Local connections are paused.") +
          "</p>" +
          btn("start", "power", "Start pairing", "primary wide") +
          btn("settings", "settings-2", "Network settings", "wide")
        : '<p>Scan with your phone camera on the same Wi-Fi network.</p><div class="ticket"><button data-act="zoom" title="Enlarge QR code" class="qr"><img src="' +
          s.qrData +
          '" alt="Phone pairing QR code"></button></div><div class="addr">' +
          i("wifi", 16) +
          "<span>" +
          esc(s.url.replace("http://", "")) +
          "</span>" +
          btn("copy", "copy", "", "ghost", "Copy link") +
          '</div><div class="secure">' +
          i("shield-check", 17) +
          "<span>Match the code on both screens to approve access.</span></div>" +
          btn("devices", "settings-2", "Connection settings", "wide")) +
    "</section>"
  );
}
function editor() {
  const d = s.decks[idx];
  return (
    '<div class="studio"><div class="board"><div class="row deck-title"><div class="deck-logo">' +
    i(d.icon, 20) +
    "</div><h2>" +
    esc(d.name) +
    "</h2>" +
    btn("rename", "pencil", "", "ghost", "Edit profile") +
    '<div class="grow"></div>' +
    btn("add", "plus", "Add key", "primary") +
    "</div>" +
    '<div class="grid">' +
    d.items.map((t, n) => tile(t, n, true)).join("") +
    (d.items.length ? "" : btn("add", "plus", "Your first key", "empty")) +
    '</div><div class="hint">' +
    i("mouse-pointer-click", 15) +
    "Click a key to edit <b>·</b>" +
    i("grip-horizontal", 16) +
    " Drag to reorder</div></div>" +
    pairing() +
    '</div><section class="summary"><div class="row"><h3>System activity</h3><div class="grow"></div>' +
    btn("stats", "arrow-up-right", "View details", "ghost small") +
    '</div><div class="meters" id="meters"></div></section>'
  );
}
function page() {
  if (tab === "editor") return editor();
  if (tab === "stats")
    return (
      '<section class="card">' +
      title(
        "Live performance",
        s.metrics.model + " · " + s.metrics.total + " GB memory",
      ) +
      '<div class="meters large" id="meters"></div><p>Last 60 seconds · GPU uses Windows engine counters or NVIDIA utilization. N/A means no counter is available.</p></section>'
    );
  if (tab === "devices")
    return (
      '<div class="two">' +
      pairing() +
      '<section class="card">' +
      title(
        "Local connection",
        "Only use PhoneDeck on a trusted private network. No account or mobile install is needed.",
      ) +
      network() +
      btn("apply", "check", "Apply & restart", "primary wide") +
      (s.online ? btn("stop", "power", "Stop server", "wide") : "") +
      "<p>Alternatively, open the displayed address on your phone using HTTP. Confirm the matching code on this PC. The web page loads over HTTP, so avoid shared or public Wi-Fi.</p></section></div>"
    );
  if (tab === "media") return previewPanel(s.mediaId, s.vlc);
  if (tab === "obs")
    return (
      '<section class="card narrow">' +
      title(
        "OBS Studio",
        "Open Tools → WebSocket Server Settings in OBS Studio. Enable the server and enter the port and password below.",
      ) +
      badge(s.obs.online, s.obs.online ? "Connected" : "Not connected") +
      (s.obs.online
        ? "<p>Use More → OBS Studio on your phone to control scenes, audio, recording and streaming.</p>" +
          btn("obsOff", "unplug", "Disconnect", "wide")
        : '<label>Local WebSocket port<input id="obsPort" type="number" value="4455"></label><label>Password<input id="obsPass" type="password" placeholder="OBS WebSocket password"></label>' +
          btn("obsOn", "plug", "Connect OBS", "primary wide") +
          "<p>Connects only to this PC. Your password is not saved.</p>") +
      "</section>"
    );
  return (
    '<div class="two settings"><section class="card">' +
    title("Touchpad", "Adjust pointer speed for the connected phone.") +
    "<label>Speed <output>" +
    s.speed +
    '×</output><input id="speed" type="range" min="0.4" max="3" step="0.1" value="' +
    s.speed +
    '"></label><hr>' +
    title(
      "Network & privacy",
      "Approve only your own phone. Press Ctrl + Alt + Shift + F12 to cut off remote input.",
    ) +
    btn("devices", "wifi", "Network settings", "wide") +
    "<hr>" +
    title(
      "Factory profiles",
      "Replace all profiles with the four built-in decks.",
    ) +
    btn("defaults", "rotate-ccw", "Restore default decks", "wide") +
    '</section><section class="card">' +
    title("Gamepad mapping", "Choose keys for games with keyboard controls.") +
    '<div class="mapkeys">' +
    Object.keys(game)
      .map(
        (k) =>
          "<label>" +
          k +
          '<select data-key="' +
          k +
          '">' +
          s.keys.map((v) => option(v, v, s.game[k] === v)).join("") +
          "</select></label>",
      )
      .join("") +
    "</div></section></div>"
  );
}
function render() {
  idx = Math.max(0, Math.min(idx, s.decks.length - 1));
  const pages = [
    ["editor", "layout-grid", "Deck editor"],
    ["devices", "smartphone", "Devices"],
    ["stats", "activity", "Performance"],
    ["obs", "radio", "OBS Studio"],
    ["media", "video", "Media"],
    ["settings", "settings-2", "Settings"],
  ];
  $("#root").innerHTML =
    '<div class="titlebar">' +
    brand +
    '<span class="slash"></span><span>Windows</span></div><div class="shell"><aside><div class="sectionname">Workspace</div>' +
    pages
      .slice(0, 5)
      .map(([v, ic, t]) => nav(v, ic, t, tab === v))
      .join("") +
    '<hr><div class="row sectionname">Profiles<div class="grow"></div>' +
    btn("new", "plus", "", "ghost", "New profile") +
    '</div><div class="profiles">' +
    s.decks
      .map((d, n) =>
        nav("profile:" + n, d.icon, d.name, idx === n && tab === "editor"),
      )
      .join("") +
    '</div><div class="grow"></div>' +
    nav("settings", "settings-2", "Settings", tab === "settings") +
    '<div class="pc row">' +
    i("monitor", 22) +
    "<div><strong>" +
    esc(s.pc) +
    '</strong><small>Windows host</small></div></div></aside><main><header class="row"><h1>' +
    pages.find((p) => p[0] === tab)[2] +
    '</h1><div class="grow"></div>' +
    badge(
      !!s.device,
      s.device ? "Phone connected" : s.online ? "Waiting for phone" : "Offline",
    ) +
    (s.vlc === "live"
      ? btn("disableVlc", "video-off", "VLC live · Stop", "liveNote")
      : "") +
    btn("help", "circle-help", "", "ghost", "Help") +
    "</header>" +
    page() +
    "</main></div>";
}
function receive(data) {
  syncPreview(data.vlc === "off" ? data.mediaId : null);
  s = data;
  const sig = JSON.stringify([
    tab === "media" ? s.mediaId : null,
    s.vlc,
    s.device,
    s.online,
    s.failure,
    s.url,
    s.decks,
    s.game,
    s.obs.online,
    s.qrData?.slice(-60),
  ]);
  if (signature !== sig) {
    signature = sig;
    render();
  }
  if ($("#meters")) $("#meters").innerHTML = meters(s.history, tab === "stats");
  if (s.request && s.request.code !== code) {
    code = s.request.code;
    modal(
      "Pair this phone?",
      "<p>" +
        (s.vlc !== "off"
          ? "VLC auto-preview is enabled for this phone. "
          : "") +
        esc(s.request.label) +
        ' wants to control this PC, including typing and shortcuts. Only approve if your phone displays the same code.</p><div class="code">' +
        code +
        '</div><div class="row">' +
        btn("decline", "x", "Decline", "grow") +
        btn("approve", "check", "Approve", "primary grow") +
        "</div>",
      true,
    );
  } else if (!s.request && code) {
    code = "";
    close();
  }
}
function iconPicker(name) {
  return (
    '<div class="iconpick">' +
    Object.keys(icons)
      .map((ic) => btn("icon:" + ic, ic, "", name === ic ? "chosen" : "", ic))
      .join("") +
    "</div>"
  );
}
function editKey(n) {
  editing = n;
  const d = s.decks[idx];
  if (n === undefined && d.items.length >= 24)
    return toast("This deck has 24 keys.");
  draft = {
    ...(d.items[n] || {
      icon: "zap",
      color: "lime",
      name: "",
      chord: "Ctrl+K",
    }),
  };
  const parts = draft.chord.split("+"),
    key = parts.pop();
  modal(
    n === undefined ? "Add key" : "Edit key",
    '<label>Button label<input id="label" maxlength="22" value="' +
      esc(draft.name) +
      '" placeholder="New shortcut"></label><label>Shortcut</label><div class="row mods">' +
      ["Ctrl", "Alt", "Shift", "Win"]
        .map((k) => btn("mod:" + k, "", k, parts.includes(k) ? "chosen" : ""))
        .join("") +
      '<select id="key">' +
      s.keys.map((v) => option(v, v, v === key)).join("") +
      '</select></div><label>Color</label><div class="row">' +
      colors
        .map(
          (c) =>
            '<button class="color ' +
            c +
            " " +
            (c === draft.color ? "chosen" : "") +
            '" data-act="color:' +
            c +
            '" aria-label="' +
            c +
            '"></button>',
        )
        .join("") +
      "</div><label>Icon</label>" +
      iconPicker(draft.icon) +
      '<div class="row actions">' +
      (n === undefined
        ? ""
        : btn("delete", "trash-2", "", "danger", "Delete key")) +
      '<div class="grow"></div>' +
      btn("close", "", "Cancel") +
      btn("save", "check", "Save key", "primary") +
      "</div>",
  );
  $("#label").focus();
}
async function decks(fn) {
  const v = structuredClone(s.decks);
  fn(v);
  if (await action("decks", v)) {
    close();
    s.decks = v;
    render();
  }
}
async function act(a, b, el) {
  const d = s.decks[idx];
  switch (a) {
    case "close":
      return close();
    case "enableVlc":
      stopPreview();
      await action("autoVlc", true);
      break;
    case "disableVlc":
      await action("autoVlc", false);
      break;
    case "startPreview":
      startPreview(s.mediaId, render);
      break;
    case "stopPreview":
      stopPreview();
      render();
      break;
    case "editor":
    case "devices":
    case "settings":
    case "stats":
    case "media":
    case "obs":
      tab = a;
      render();
      break;
    case "help":
      modal(
        "Using PhoneDeck",
        "<p>Scan the QR code on a trusted network and approve the code here. Keep this app running, then focus the target Windows app.</p><p>Click keys here to customize them. Tap keys on the phone to send them. Presentation controls require the slideshow window to have focus. For OBS, first connect under OBS Studio.</p><p>If pairing fails, check the selected adapter, Wi-Fi isolation and Windows private firewall access. Closing the window stops the server.</p>",
      );
      break;
    case "zoom":
      modal(
        "Scan to pair",
        '<img style="width:100%;border-radius:16px" src="' +
          s.qrData +
          '" alt="Pairing QR code"><p>' +
          esc(s.url) +
          "</p>",
      );
      break;
    case "copy":
      await navigator.clipboard.writeText(s.url);
      toast("Address copied");
      break;
    case "profile":
      idx = +b;
      tab = "editor";
      render();
      break;
    case "add":
      editKey();
      break;
    case "tile":
      editKey(+b);
      break;
    case "color":
    case "icon":
      draft[a] = b;
      el.parentElement.querySelector(".chosen")?.classList.remove("chosen");
      el.classList.add("chosen");
      break;
    case "mod":
      el.classList.toggle("chosen");
      break;
    case "save":
      draft.name = $("#label").value;
      draft.chord = [...document.querySelectorAll(".mods .chosen")]
        .map((e) => e.innerText)
        .concat($("#key").value)
        .join("+");
      return decks((v) => {
        v[idx].items[editing ?? d.items.length] = draft;
      });
    case "delete":
      return decks((v) => v[idx].items.splice(editing, 1));
    case "new":
    case "rename": {
      if (a === "new" && s.decks.length >= 16)
        return toast("Maximum 16 profiles.");
      draft = { icon: a === "new" ? "star" : d.icon };
      modal(
        a === "new" ? "New profile" : "Edit profile",
        '<label>Profile name<input id="label" maxlength="24" value="' +
          (a === "new" ? "" : esc(d.name)) +
          '"></label><label>Icon</label>' +
          iconPicker(draft.icon) +
          '<div class="row actions">' +
          (a === "rename" && s.decks.length > 1
            ? btn("remove", "trash-2", "Delete", "danger")
            : "") +
          '<div class="grow"></div>' +
          btn("profileSave:" + a, "check", "Save profile", "primary") +
          "</div>",
      );
      $("#label").focus();
      break;
    }
    case "remove":
      modal(
        "Delete profile?",
        "<p>Remove " +
          esc(d.name) +
          " and all its keys?</p>" +
          btn("confirmRemove", "trash-2", "Delete profile", "danger wide"),
      );
      break;
    case "confirmRemove":
      return decks((v) => v.splice(idx, 1));
    case "profileSave":
      draft.name = $("#label").value;
      if (!draft.name.trim()) return toast("Enter a profile name");
      tab = "editor";
      return decks((v) => {
        if (b === "new") {
          idx = v.length;
          v.push({ ...draft, items: [] });
        } else Object.assign(v[idx], draft);
      });
    case "defaults":
      modal(
        "Reset all profiles?",
        "<p>Your custom decks and edited shortcuts will be replaced.</p>" +
          btn("reset", "rotate-ccw", "Reset profiles", "danger wide"),
      );
      break;
    case "reset":
      return decks((v) => v.splice(0, v.length, ...defaults));
    case "start":
      return action("start", { ip: s.ip, port: s.port });
    case "apply":
      return action("start", { ip: $("#net").value, port: +$("#port").value });
    case "obsOn":
      return action("obsConnect", {
        port: +$("#obsPort").value,
        password: $("#obsPass").value,
      });
    case "obsOff":
      return action("obsDisconnect");
    case "approve":
    case "decline":
      return action(a, code);
    case "disconnect":
    case "stop":
      return action(a);
  }
}
document.onclick = (e) => {
  const el = e.target.closest("[data-act]");
  if (el) {
    const [a, b] = el.dataset.act.split(":");
    act(a, b, el).catch((err) => toast(err.message));
  }
};
document.oninput = (e) => {
  if (e.target.id === "speed") $("output").value = e.target.value + "×";
};
document.onchange = (e) => {
  if (e.target.id === "speed") action("speed", +e.target.value);
  if (e.target.dataset.key)
    action("game", { name: e.target.dataset.key, key: e.target.value });
};
document.ondragstart = (e) => {
  const el = e.target.closest(".tile");
  if (el) {
    drag = +el.dataset.act.split(":")[1];
    e.dataTransfer.setData("text/plain", String(drag));
  }
};
document.ondragover = (e) => {
  if (e.target.closest(".tile")) e.preventDefault();
};
document.ondrop = (e) => {
  e.preventDefault();
  const el = e.target.closest(".tile");
  if (!el || drag < 0) return;
  const n = +el.dataset.act.split(":")[1];
  decks((v) => {
    const items = v[idx].items;
    items.splice(n, 0, items.splice(drag, 1)[0]);
  });
};
document.ondragend = () => (drag = -1);
api.watch(receive);
api.state().then(receive);
