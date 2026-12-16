const path = require("node:path"),
  cp = require("node:child_process");
const runtime = process.argv[2] || __dirname;
const meta = path.join(process.env.SystemRoot, "System32", "WinMetadata");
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
    "/target:exe",
    "/platform:x64",
    "/optimize+",
    "/r:System.Runtime.dll",
    "/r:System.Web.Extensions.dll",
    "/r:System.Drawing.dll",
    ...["Media", "Foundation", "Storage"].map(
      (name) => "/r:" + path.join(meta, "Windows." + name + ".winmd"),
    ),
    "/out:" + path.join(runtime, "Media.exe"),
    "Media.cs",
  ],
  { stdio: "inherit" },
);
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
    "/target:exe",
    "/platform:x64",
    "/optimize+",
    "/r:System.Runtime.dll",
    "/r:System.Drawing.dll",
    ...["Foundation", "Graphics", "Storage"].map(
      (name) => "/r:" + path.join(meta, "Windows." + name + ".winmd"),
    ),
    "/out:" + path.join(runtime, "VlcPreview.exe"),
    "VlcPreview.cs",
  ],
  { stdio: "inherit" },
);
