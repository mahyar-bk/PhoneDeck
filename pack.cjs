const fs = require("node:fs"),
  path = require("node:path"),
  cp = require("node:child_process");
if (process.platform !== "win32" || process.arch !== "x64")
  throw Error("Use Node x64 on Windows");
const out = path.resolve(process.argv[2] || "dist/PhoneDeck"),
  runtime = path.join(out, "runtime");
fs.mkdirSync(runtime, { recursive: true });
const copy = (file, dest = file) =>
  fs.cpSync(file, path.join(runtime, dest), { recursive: true });
copy(process.execPath, "node.exe");
copy("NODE-LICENSE.txt");
copy("studio.cjs");
copy("web");
for (const name of fs.readdirSync("src").filter((x) => x.endsWith(".cjs")))
  copy("src/" + name);
for (const [dir, meta] of Object.entries(
  require("./package-lock.json").packages,
)) {
  if (
    !dir ||
    meta.dev ||
    (meta.os && !meta.os.includes("win32")) ||
    (meta.cpu && !meta.cpu.includes("x64"))
  )
    continue;
  copy(dir);
}
for (const file of [
  "README.md",
  "README.fa.md",
  "CHANGELOG.md",
  "docs",
  "web/icon.png",
]) {
  fs.cpSync(file, path.join(out, file), { recursive: true });
}
fs.copyFileSync("راهنما.txt", path.join(out, "راهنما.txt"));
cp.execFileSync(
  path.join(
    process.env.SystemRoot,
    "Microsoft.NET",
    "Framework64",
    "v4.0.30319",
    "csc.exe",
  ),
  [
    "/nologo",
    "/target:winexe",
    "/platform:x64",
    "/optimize+",
    "/win32icon:web/icon.ico",
    "/out:" + path.join(out, "PhoneDeck.exe"),
    "PhoneDeck.cs",
  ],
  { stdio: "inherit" },
);
cp.execFileSync(process.execPath, ["build-media.cjs", runtime], {
  stdio: "inherit",
});
console.log(out);
