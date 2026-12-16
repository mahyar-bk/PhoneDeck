# Release notes

## v1.2.0 · VLC auto-preview

Update the Windows app. In **Media**, click **Enable VLC auto-preview** once. Open Media on your paired phone and play a video in VLC. No new APK is needed.

- The setting persists for future approved phones. Video, subtitles, paused frames and overlays within the video area may be visible. Leaving Media on the phone or disconnecting ends capture. Disable the option to stop automatic sharing.
- Designed for VLC 3 installed under Program Files and Windows 10 version 1903 or newer. Keep one VLC video window visible. For other players, turn off automatic preview and choose a window manually.
- The test detected a real libVLC video viewport. Windows denied live capture in the test environment. Automatic start, stop and reconnect were tested with synthetic frames.

### پیش‌نمایش خودکار VLC

برنامهٔ ویندوز را به‌روز کنید. در بخش Media یک‌بار **Enable VLC auto-preview** را فعال کنید. فیلم را در VLC باز کنید و در گوشی به Media بروید. این تنظیم برای گوشی‌هایی که بعداً تأیید می‌کنید هم باقی می‌ماند. برای غیرفعال‌کردن، **Turn off auto-preview** را بزنید. اپ اندروید تغییری نکرده است.

تشخیص ویدیو با موتور VLC آزمایش شد. به دلیل محدودیت دسترسی ویندوز، ضبط زنده در محیط تست تأیید نشد.

## v1.1.0 · Now playing and video preview

**Update PhoneDeck on Windows and reconnect your phone.** The Android APK remains at 1.0.2.

- View song details, album art and playback time from compatible Windows media sessions. Drag to seek or jump ten seconds backwards or forwards.
- For a live preview, open Media on the phone and choose a player window or tab in Media on Windows. The phone can see everything in that selection until sharing stops. Sound stays on the PC.
- Six automated tests passed. Browser checks used simulated playback and video. Live Windows media access was blocked in the test environment. Player support varies. Protected video may be blank.

### مشخصات آهنگ و تصویر زنده

نسخهٔ ویندوز را به‌روز کنید و گوشی را دوباره وصل کنید. نصب مجدد اپ اندروید لازم نیست. در پخش‌کننده‌های سازگار، نام آهنگ، خواننده، آلبوم، کاور و زمان پخش را ببینید و با نوار زمان یا دکمه‌های ۱۰ ثانیه‌ای جابه‌جا شوید.

برای نمایش فیلم، بخش Media گوشی را باز کنید و در Media ویندوز پنجره یا تب پخش را انتخاب کنید. کل تصویر انتخاب‌شده روی گوشی دیده می‌شود و صدا روی کامپیوتر می‌ماند. پخش واقعی در محیط تست ویندوز در دسترس نبود. تصویر بعضی فیلم‌های محافظت‌شده ممکن است سیاه باشد.

## v1.0.2 · QR scanner and immersive mode

- Open **Scan QR code** in the Android app and point your camera at PhoneDeck on Windows. Pairing starts automatically. Compare the six digits on both screens and approve on your PC.
- Frames are processed locally. Camera access is optional and manual entry is still available.
- Immersive mode hides the status and navigation bars. Swipe from an edge to bring them back temporarily. Removed extra system bar padding.
- Signed Android update (52.5 KiB) with the same certificate. The Windows ZIP is unchanged. Use a trusted LAN. The controller loads over HTTP.
- QR decoding passed in all four rotations and with a Windows pairing code. Physical camera and screen layout testing is pending.

### اسکن مستقیم و حالت تمام‌صفحه

روی «اسکن کد QR» بزنید و دوربین را سمت کد ویندوز بگیرید. درخواست اتصال خودکار ارسال می‌شود. پس از تطبیق کد شش‌رقمی، اتصال را روی کامپیوتر تأیید کنید. پردازش تصویر روی گوشی انجام می‌شود. ورود دستی همچنان در دسترس است.

فاصلهٔ اضافی نوارهای سیستم حذف شده است. برای نمایش موقت نوار اعلان یا پیمایش از لبهٔ نمایشگر به داخل بکشید. بستهٔ ویندوز تغییری نکرده است. پیش‌نمایش دوربین و چیدمان روی گوشی واقعی هنوز آزمایش نشده‌اند.

## v1.0.1 · Android companion

- Signed 16.5 KiB APK for Android 7+ with an updated system WebView. The Windows ZIP is unchanged from v1.0.0.
- Enter the private address displayed on Windows or share the QR link as text. Check the pairing code before approving. Use a trusted LAN only as the controller page uses HTTP.
- The APK requests only INTERNET. The native connection screen supports English and Persian. Android device testing is pending.

### نسخهٔ اندروید

فایل APK را روی اندروید ۷ یا بالاتر با WebView به‌روز نصب کنید. آدرس زیر QR ویندوز را وارد کنید یا لینک QR را با اپ به اشتراک بگذارید. کد دو صفحه را پیش از تأیید مقایسه کنید. فقط از شبکهٔ مورد اعتماد استفاده کنید. نسخهٔ ویندوز تغییری نکرده است. نصب روی گوشی فیزیکی هنوز آزمایش نشده است.

## v1.0.0 · First release

Download **PhoneDeck-Windows-x64.zip**, extract the entire folder and run **PhoneDeck.exe**. Keep the runtime folder beside the launcher. Requires Windows 10 or 11 x64 and Chrome or Edge.

- Pair one phone by QR and confirm the six-digit code on Windows.
- Customize shortcut decks, type Unicode text and use touch, media and presentation controls.
- Map game buttons to keyboard keys, view system stats and connect to local OBS WebSocket v5.

Use a trusted private network. The initial phone page uses HTTP. Game controls emulate a keyboard. Testing used browser emulation and a mock OBS server.

[English guide](https://github.com/mahyar-bk/PhoneDeck/blob/v1.0.0/README.md) · [راهنمای فارسی](https://github.com/mahyar-bk/PhoneDeck/blob/v1.0.0/README.fa.md)

### نخستین انتشار

بستهٔ ویندوز را کامل استخراج کنید و فایل اجرایی را در کنار پوشهٔ runtime باز کنید. به ویندوز ۱۰ یا ۱۱ نسخهٔ ۶۴ بیتی و Chrome یا Edge نیاز دارید.

گوشی را با QR متصل کنید و کد شش‌رقمی را در ویندوز تأیید کنید. میان‌برهای قابل ویرایش، تاچ‌پد، تایپ فارسی، کنترل رسانه، ارائه، کنترل OBS و نمایش عملکرد سیستم در این نسخه قرار دارند.

فقط از شبکهٔ خصوصی مورد اعتماد استفاده کنید. صفحهٔ اولیه با HTTP بارگذاری می‌شود. حالت بازی کلیدهای کیبورد را شبیه‌سازی می‌کند. آزمایش‌ها با مرورگر و سرور آزمایشی OBS انجام شده‌اند.
