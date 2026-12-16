const nacl = require("tweetnacl");
const enc = new TextEncoder(),
  dec = new TextDecoder();
const hex = (bytes) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
function unhex(s) {
  if (typeof s !== "string" || !/^[a-f0-9]{64}$/.test(s))
    throw Error("Invalid public key");
  return Uint8Array.from(s.match(/../g), (v) => parseInt(v, 16));
}
function pair() {
  const p = nacl.box.keyPair();
  return { pub: hex(p.publicKey), secret: p.secretKey };
}
function channel(local, remote, host) {
  const key = nacl.box.before(unhex(remote), local.secret);
  const code = String(
    parseInt(hex(nacl.hash(key)).slice(0, 10), 16) % 1000000,
  ).padStart(6, "0");
  let tx = 0,
    rx = 0;
  function nonce(dir, n) {
    const b = new Uint8Array(24);
    b[0] = Number(dir);
    new DataView(b.buffer).setFloat64(8, n);
    return b;
  }
  return {
    code,
    send(data) {
      return nacl.secretbox(
        enc.encode(JSON.stringify(data)),
        nonce(host, ++tx),
        key,
      );
    },
    read(bytes) {
      const msg = nacl.secretbox.open(
        new Uint8Array(bytes),
        nonce(!host, ++rx),
        key,
      );
      if (!msg) throw Error("Invalid message");
      return JSON.parse(dec.decode(msg));
    },
  };
}
module.exports = { pair, channel };
