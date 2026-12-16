const fs = require("node:fs"),
  esbuild = require("esbuild");
fs.mkdirSync("web", { recursive: true });
const names =
  `layout-grid copy clipboard undo-2 redo-2 scan-line panels-top-left search monitor skip-back play skip-forward volume-x code-xml terminal folder-open square-terminal save align-left message-square replace panel-left files triangle-alert bug presentation projector arrow-left arrow-right moon sun pencil mouse-pointer-2 eraser square music-2 volume-1 volume-2 maximize cpu memory-stick gpu monitor-dot activity settings-2 settings wifi wifi-off monitor-smartphone smartphone tablet-smartphone qr-code plus x check refresh-cw chevron-down chevron-right chevron-left chevron-up move rotate-ccw grip-vertical grip-horizontal ellipsis trash-2 plus-square keyboard mouse touchpad gamepad-2 circle-dot video camera mic mic-off radio cast app-window palette heart star layers zap bolt sparkles sliders-horizontal lightbulb crop bell folder send rocket lock-keyhole shield-check cable power unplug plug replace-all panel-right clock-3 arrow-up arrow-down arrow-up-right arrow-down-left arrow-up-down timer circle-help mouse-pointer-click music headphones pause circle circle-stop screen-share airplay list menu volume video-off equal settings-2 bluetooth circle-plus check-check dot film clapperboard audio-lines command pointer circle-play shield settings-2 scan tablet maximize-2 minimize-2 keyboard-music loader rotate-cw folder-plus circle-check sliders-vertical sun-medium circle-pause radio-tower history arrow-right-left link unlink`.split(
    " ",
  );
const icons = {};
for (const n of names) {
  const p = "node_modules/lucide-static/icons/" + n + ".svg";
  if (!fs.existsSync(p)) {
    console.log("missing", n);
    continue;
  }
  icons[n] = fs
    .readFileSync(p, "utf8")
    .split('stroke-linejoin="round"')[1]
    .split(">")
    .slice(1)
    .join(">")
    .split("</svg")[0]
    .trim();
}
fs.writeFileSync("web/icons.json", JSON.stringify(icons));
fs.copyFileSync(
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  "web/inter.woff2",
);
for (const n of ["@fontsource-variable/inter", "lucide-static"])
  fs.copyFileSync(
    "node_modules/" + n + "/LICENSE",
    "web/" + n.split("/").pop() + "-LICENSE.txt",
  );
for (const mode of ["phone", "desktop"]) {
  fs.writeFileSync(
    "web/" + mode + ".html",
    '<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#101114"><meta name="apple-mobile-web-app-capable" content="yes"><meta http-equiv="Content-Security-Policy" content="default-src \'self\';connect-src ws:;img-src \'self\' data:;style-src \'self\' \'unsafe-inline\'"><title>PhoneDeck</title><link rel="icon" href="/icon.png"><link rel="stylesheet" href="app.css"></head><body class="' +
      mode +
      '"><div id="root"></div><dialog></dialog><div id="toast" hidden></div><script src="' +
      mode +
      '.js"></script></body></html>',
  );
  esbuild.buildSync({
    entryPoints: ["src/" + mode + ".js"],
    outfile: "web/" + mode + ".js",
    bundle: true,
    platform: "browser",
    minify: true,
  });
}
fs.copyFileSync("src/app.css", "web/app.css");
