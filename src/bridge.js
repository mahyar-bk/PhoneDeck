// The desktop endpoint is loopback-only. Key material never appears in HTTP requests.
const key = location.hash.slice(1) || sessionStorage.getItem("desk");
sessionStorage.setItem("desk", key);
history.replaceState(null, "", "/");
const socket = new WebSocket("ws://" + location.host + "/studio");
const queries = new Map();
let callback,
  ready,
  count = 0;
const initial = new Promise((resolve) => (ready = resolve));
socket.onopen = () => socket.send(JSON.stringify({ key }));
socket.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.status) {
    ready(m.status);
    callback?.(m.status);
  } else {
    const q = queries.get(m.id);
    queries.delete(m.id);
    if (q) m.error ? q.reject(Error(m.error)) : q.resolve();
  }
};
socket.onclose = () => {
  window.dispatchEvent(new Event("studioClosed"));
  document.querySelector("dialog")?.close();
  document.querySelector("#root").innerHTML =
    '<div style="padding:40px"><h1>Session closed</h1><p>Open PhoneDeck.exe again to reconnect.</p></div>';
};
window.deckHost = {
  watch: (fn) => (callback = fn),
  state: () => initial,
  action: (type, data) =>
    new Promise((resolve, reject) => {
      const id = ++count;
      queries.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, type, data }));
    }),
};
