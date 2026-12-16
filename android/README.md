# PhoneDeck for Android

[Download signed APK](https://github.com/mahyar-bk/PhoneDeck/releases/latest/download/PhoneDeck-Android.apk) · [راهنمای فارسی](../README.fa.md)

The native connection screen accepts a private IPv4 address, an optional port or a shared PhoneDeck QR URL. The default port is 47831. The app remembers the address and port locally. It discards the QR fragment when saving a connection. Confirm the matching code on Windows each time.

The system WebView loads the controller from your Windows host over HTTP. Use a trusted LAN and keep WebView updated. The app declares only INTERNET. It includes no third-party SDK, camera scanner, JavaScript bridge or background service. Android Back returns to the address screen. Moving to the background ends the controller session. The connection screen follows Persian or English system language. The controller follows the Windows host UI.

## Build

Use Python 3, a JDK (tested with 25), Android SDK Platform 36 and Build Tools 36.0.0. Set `JAVA_HOME` and `ANDROID_HOME`. From the repository root, run `python android/build.py`. The script runs the address tests, then builds `android/build/unsigned.apk` using aapt2, javac, D8 and zipalign.

For a signed build, set `PHONEDECK_KEYSTORE` to your own single-key keystore outside the checkout and `PHONEDECK_STORE_PASS` to its password in the build environment. Use the same password for the key. Run the same command. The script produces `android/build/PhoneDeck-Android.apk` and verifies it with apksigner. Never commit signing material. A different signing certificate cannot update the official installation in place.

## Release verification

The first Android release has version code 1, package `io.github.mahyarbk.phonedeck` and certificate SHA-256 `f7f573b537e14294ad3a1309ac6cef59fa5bb9539cc59c3a939c98308bab3f10`.

The address tests and APK verification passed. Browser tests exercised the Windows controller with the same resource list. Installation and WebView behavior still need verification on a physical Android device.
