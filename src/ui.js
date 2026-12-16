import icons from "../web/icons.json";
export const $ = (s) => document.querySelector(s);
export const esc = (t) =>
  String(t ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
export const i = (name, size = 18) =>
  '<svg width="' +
  size +
  '" height="' +
  size +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  (icons[name] || icons.zap) +
  "</svg>";
export const brand =
  '<div class="brand"><svg width="32" height="32" viewBox="0 0 36 36" fill="currentColor"><g transform="translate(6 3) skewX(-10)"><rect width="14" height="14" rx="4"/><rect x="17" width="14" height="14" rx="4"/><rect y="17" width="14" height="14" rx="4"/><path d="M17 17H31V23Q31 31 23 31H17Z" opacity=".58"/></g></svg>PhoneDeck</div>';
export const btn = (act, icon, label = "", cls = "", title = label) =>
  '<button data-act="' +
  act +
  '" class="' +
  cls +
  '" title="' +
  esc(title || act) +
  '">' +
  (icon ? i(icon) : "") +
  (label ? "<span>" + esc(label) + "</span>" : "") +
  "</button>";
export const badge = (active, name) =>
  '<span class="badge ' +
  (active ? "active" : "") +
  '"><b></b>' +
  esc(name) +
  "</span>";
export const tile = (t, n, edit = false) =>
  '<button class="tile ' +
  t.color +
  '" data-act="tile:' +
  n +
  '" ' +
  (edit ? 'draggable="true"' : "") +
  '><span class="tilehead">' +
  i(t.icon, 25) +
  (edit ? "<small>" + String(n + 1).padStart(2, "0") + "</small>" : "") +
  "</span><strong>" +
  esc(t.name) +
  "</strong><em>" +
  esc(t.chord.split("+").join(" + ")) +
  "</em></button>";
export const close = () => {
  const t = $("#toast");
  if (t) document.body.append(t);
  $("dialog").close();
};
export function modal(title, html, locked = false) {
  const d = $("dialog");
  document.body.append($("#toast"));
  d.innerHTML =
    '<div class="row modalhead"><h2>' +
    esc(title) +
    '</h2><div class="grow"></div>' +
    (!locked ? btn("close", "x", "", "ghost", "Close") : "") +
    "</div>" +
    html;
  d.oncancel = (e) => {
    if (locked) e.preventDefault();
  };
  if (!d.open) d.showModal();
}
let timeout;
export function toast(text) {
  const t = $("#toast");
  ($("dialog").open ? $("dialog") : document.body).append(t);
  t.hidden = false;
  t.textContent = text;
  clearTimeout(timeout);
  timeout = setTimeout(() => (t.hidden = true), 2600);
}
export const spark = (name, arr, wide) => {
  const vals = arr.map((a) => a[name] ?? 0),
    w = wide ? 500 : 106,
    h = wide ? 105 : 32;
  if (vals.length === 1) vals.unshift(vals[0]);
  const points = vals
    .map(
      (v, n) =>
        ((w * n) / (vals.length - 1)).toFixed(1) +
        "," +
        (h - 2 - (v * (h - 5)) / 100).toFixed(1),
    )
    .join(" ");
  return (
    '<svg class="chart" viewBox="0 0 ' +
    w +
    " " +
    h +
    '" preserveAspectRatio="none"><defs><linearGradient id="grad' +
    name +
    '" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".25"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><polygon points="' +
    0 +
    "," +
    h +
    " " +
    points +
    " " +
    w +
    "," +
    h +
    '" fill="url(#grad' +
    name +
    ')"/><polyline fill="none" stroke="currentColor" vector-effect="non-scaling-stroke" stroke-width="2" points="' +
    points +
    '"/></svg>'
  );
};
export function meters(arr, wide = false) {
  const m = arr.at(-1);
  if (!m) return "";
  return ["cpu", "ram", "gpu"]
    .map(
      (name, n) =>
        '<div class="meter ' +
        ["lime", "violet", "aqua"][n] +
        '"><div><span class="row">' +
        i(["cpu", "memory-stick", "gpu"][n], 16) +
        name.toUpperCase() +
        "</span><strong>" +
        (m[name] == null ? "N/A" : m[name] + "%") +
        "</strong></div>" +
        spark(name, arr, wide) +
        "</div>",
    )
    .join("");
}
export { icons };
