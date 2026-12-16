<div align="center">
<img src="web/icon.png" width="82" alt="">
<h1>PhoneDeck</h1>
<p><strong>Turn your phone into a control deck for Windows.</strong><br>
Run a presentation, switch an OBS scene or use the touchpad from your phone browser.</p>

[![Android](https://img.shields.io/badge/Android-APK%20%C2%B7%2052.5%20KiB-95efbf?style=for-the-badge&labelColor=1b2029)](https://github.com/mahyar-bk/PhoneDeck/releases/latest/download/PhoneDeck-Android.apk)
[![Windows x64](https://img.shields.io/badge/Windows_x64-Download-c9fa56?style=for-the-badge&labelColor=1b2029)](https://github.com/mahyar-bk/PhoneDeck/releases/latest/download/PhoneDeck-Windows-x64.zip)
[![Release](https://img.shields.io/github/v/release/mahyar-bk/PhoneDeck?style=for-the-badge&color=a4c1ff&labelColor=1b2029)](https://github.com/mahyar-bk/PhoneDeck/releases)

**English** · [فارسی](README.fa.md) · [Release notes](CHANGELOG.md) · [Report a bug](https://github.com/mahyar-bk/PhoneDeck/issues/new)

<img src="docs/images/desktop.png" alt="Windows editor with shortcut profiles, pairing and system activity" width="100%">
</div>

## Pair in a minute

You'll need a Windows 10 or 11 x64 PC with Chrome or Edge, a modern phone browser and a trusted private network. The portable ZIP includes the runtime. No mobile app, account or cloud service is required.

1. [Download the Windows ZIP](https://github.com/mahyar-bk/PhoneDeck/releases/latest/download/PhoneDeck-Windows-x64.zip), extract everything and run **PhoneDeck.exe** beside the **runtime** folder.
2. Connect your phone to the same local network. In **Devices**, choose the PC's Wi-Fi or Ethernet address. If Windows asks, allow access on private networks only.
3. Scan the QR on **your PC**. The screenshot above uses a loopback address for illustration.
4. Compare the six digits on both screens. Approve on Windows only if they match and you initiated the connection.

> [!IMPORTANT]
> A paired phone can type and control the mouse. Commands use an encrypted session, but the phone page itself loads over HTTP and could be modified on a hostile network. Use a trusted LAN only. Never forward the port to the internet.

## Android app · 52.5 KiB

[Install the signed APK](https://github.com/mahyar-bk/PhoneDeck/releases/latest/download/PhoneDeck-Android.apk) on Android 7.0+ with an updated Android System WebView. Start PhoneDeck on Windows. Tap **Scan QR code**, allow camera access and aim at the PC’s pairing QR. The app opens the connection automatically. You can also enter the address manually or share the QR link as text. Compare the six digits on both screens before approving.

The camera runs only during scanning. Frames are processed locally. The app hides the status and navigation bars. Swipe from an edge to temporarily reveal them.

The APK loads controls directly from your PC on the local network. Back or switching apps ends the connection. Only the last address and port are saved. The connection screen supports English and Persian. The controller is in English. [Build and verification](android/README.md)

## On your phone

<p align="center">
<img src="docs/images/mobile.png" width="23%" alt="Shortcut grid">
<img src="docs/images/track.png" width="23%" alt="Touchpad">
<img src="docs/images/media.png" width="23%" alt="Media controls">
<img src="docs/images/stats.png" width="23%" alt="Live system stats">
</p>

| Mode | Try this |
| --- | --- |
| Deck | Start with Essentials, VS Code, Presentation or Media. In the Windows editor, click a tile to change its shortcut, color or icon. Drag to reorder. Each profile holds up to 24 keys. |
| Touch | Move with one finger, tap to click, scroll with two fingers or hold and drag. Send Unicode text, including Persian. |
| Media | Play, pause, skip, mute or change the Windows volume. |
| Game | Turn the phone sideways and match the button mappings to your game's keyboard bindings. Games requiring XInput or a physical controller are unsupported. |
| More | Present slides, check CPU, RAM and supported GPU counters, or control OBS. |

![Landscape game controls](docs/images/game.png)

### Now playing and live video

Update the **Windows host to 1.2.0** and reconnect. The Android 1.0.2 app and browser load the new control surface directly from your PC.

- Open **Media** on your phone. On Windows 10 version 1809 or newer, compatible players expose the title, artist, album, artwork, duration and playback position through Windows media sessions. Drag the slider or tap **−10 / +10** to seek. Unavailable controls are disabled.
- **Automatic VLC preview** — On Windows, open **Media → Enable VLC auto-preview** once. Play a video in VLC and open Media on the paired phone. PhoneDeck looks for a single visible VLC 3 video output and shares its video area, including subtitles, paused frames and any overlays within it. Keep VLC restored. Multiple video outputs, unsupported renderers or protected content can prevent preview.
- Requires Windows 10 version 1903 or later and VLC 3 installed under Program Files. The choice is saved on the PC for subsequent approved phones. Leaving Media on the phone or disconnecting ends capture. Click **VLC live · Stop** or **Turn off auto-preview** to disable future automatic sharing. Windows must permit window capture.
- To preview a video manually with auto-preview off, keep Media open on the phone and select **Media → Choose a window or tab** on Windows. Share only the player window or tab. All visible content in that selection can appear on the phone. Audio stays on the PC. The preview is a low-frame-rate stream (up to 640 × 400 pixels), and protected video may appear black.
- Use **Stop sharing** on Windows, leave Media on the phone, or disconnect to end preview. Playback controls follow the current Windows media session, which can differ from the selected window.

<p align="center">
<img src="docs/images/media.png" width="31%" alt="Sample album cover and timeline">
<img src="docs/images/video.png" width="31%" alt="Live preview of a sample animation">
</p>

VLC detection was checked with a test video in libVLC 3.0.24. Windows denied frame capture in the test environment, so live VLC capture remains unverified. The screenshots use test content. Browser tests used a simulated player and capture stream. The Windows test environment denied access to live media sessions. Verify your player and device before relying on seeking or capture.

### Run a presentation

Bring PowerPoint to the foreground on Windows. Use the Presentation deck to start from the current slide, advance, black out the screen or end the show. VS Code and presentation shortcuts follow the focused window.

### Connect OBS Studio

In OBS, open **Tools → WebSocket Server Settings** and enable the v5 server with authentication. Enter the port (usually `4455`) and password in the Windows **OBS Studio** panel. Open **More → OBS Studio** on the phone to switch scenes, mute supported sources, record or stream. PhoneDeck connects to OBS on the same PC and keeps its password in memory.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| QR won't open | Check the selected adapter and private firewall rules. A guest Wi-Fi network or VPN may isolate devices. The default phone port is `47831`. |
| Desktop window missing | Right-click the PhoneDeck tray icon and choose **Open in default browser**. |
| Pairing expired | Scan the current QR again. Only one phone can connect at a time. |
| Need to disconnect | Use **Disconnect phone** in the tray or press **Ctrl + Alt + Shift + F12** if registered. **Quit PhoneDeck** stops the host. |

## Build on Windows

Use Node.js 24 x64 (tested with 24.19.0), npm and the .NET Framework 4.x x64 C# compiler. Run in PowerShell.

```powershell
git clone https://github.com/mahyar-bk/PhoneDeck.git
cd PhoneDeck
npm ci
npm run build
npm test
npm run pack
```

Open `dist/PhoneDeck/PhoneDeck.exe`. For development, run `npm start` and open the private URL printed in the console within 45 seconds. Keep that URL private. Profiles live in `%LOCALAPPDATA%\PhoneDeck\profiles.json`. The packer copies the running Node executable. Match `NODE-LICENSE.txt` to the runtime you distribute.

**Testing** covers encrypted pairing, replay rejection, approval, key release, shortcut parsing and a mock OBS server. Browser tests used simulated phone viewports and captured input commands. Physical phones, live OBS and game compatibility still need device testing.

Please include your Windows version, phone browser and steps to reproduce when [opening an issue](https://github.com/mahyar-bk/PhoneDeck/issues/new). Remove QR codes, pairing codes, passwords and local addresses from screenshots.
