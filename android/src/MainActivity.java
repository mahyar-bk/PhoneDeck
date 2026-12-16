package io.github.mahyarbk.phonedeck;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Bundle;
import android.text.InputType;
import android.view.*;
import android.view.inputmethod.*;
import android.webkit.*;
import android.widget.*;
import java.io.ByteArrayInputStream;
import java.util.Locale;

public final class MainActivity extends Activity {
    private static final int BG = 0xff0e0f12, LIME = 0xffcefa65, TEXT = 0xfff4f4f7, MUTED = 0xffa4a8b4;
    private FrameLayout frame;
    private WebView controller;
    private EditText address;
    private boolean fa;

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private String tr(String english, String persian) { return fa ? persian : english; }

    private GradientDrawable box(int color) {
        GradientDrawable shape = new GradientDrawable();
        shape.setCornerRadius(dp(16));
        shape.setColor(color);
        return shape;
    }

    private TextView label(LinearLayout parent, String text, int size, int color, int margin) {
        TextView view = new TextView(this);
        view.setText(text);
        view.setTextColor(color);
        view.setTextSize(size);
        view.setPadding(0, dp(margin), 0, 0);
        if (size >= 20) view.setTypeface(Typeface.DEFAULT_BOLD);
        parent.addView(view);
        return view;
    }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        fa = "fa".equals(Locale.getDefault().getLanguage());
        frame = new FrameLayout(this);
        frame.setBackgroundColor(BG);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            frame.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets edges = insets.getInsets(
                    WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(edges.left, edges.top, edges.right, edges.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(frame);
        immersive();
        if (Build.VERSION.SDK_INT >= 33)
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::goBack);
        showConnect();
        if (Intent.ACTION_SEND.equals(getIntent().getAction())) {
            String shared = getIntent().getStringExtra(Intent.EXTRA_TEXT);
            if (shared != null && shared.length() < 150) address.setText(shared);
        }
    }

    private Scanner scanner;

    private void immersive() {
        Window window = getWindow();
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController bars = window.getInsetsController();
            if (bars != null) {
                bars.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                bars.hide(WindowInsets.Type.systemBars());
            }
        } else {
            window.getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (focused) immersive();
    }

    private void requestScan() {
        if (checkSelfPermission(android.Manifest.permission.CAMERA) == 0) scan();
        else requestPermissions(new String[]{android.Manifest.permission.CAMERA}, 71);
    }

    @Override public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(code, permissions, results);
        if (code != 71) return;
        if (results.length > 0 && results[0] == 0) scan();
        else Toast.makeText(this, tr("Camera unavailable. Enter the address below the QR.",
            "دسترسی دوربین فعال نیست. آدرس زیر QR را وارد کنید."), Toast.LENGTH_LONG).show();
    }

    private void stopScan() {
        if (scanner != null) scanner.close();
        scanner = null;
    }

    private void scan() {
        getSystemService(InputMethodManager.class).hideSoftInputFromWindow(address.getWindowToken(), 0);
        frame.removeAllViews();
        TextView hint = new TextView(this);
        hint.setText(tr("Center the PhoneDeck QR code", "کد QR برنامه را وسط کادر قرار دهید"));
        hint.setTextSize(17);
        hint.setTextColor(TEXT);
        hint.setGravity(Gravity.CENTER);
        hint.setBackground(box(0xe5101114));
        scanner = new Scanner(this, (source, value) -> {
            if (source != scanner) return;
            if (value == null) {
                showConnect();
                Toast.makeText(this, tr("Cannot open camera. Enter the PC address.",
                    "دوربین در دسترس نیست. آدرس را وارد کنید."), Toast.LENGTH_LONG).show();
            } else if (value.isEmpty()) {
                hint.setText(tr("Use the QR on PhoneDeck for Windows", "کد PhoneDeck ویندوز را اسکن کنید"));
            } else {
                stopScan();
                address.setText(value);
                connect();
            }
        });
        frame.addView(scanner);
        View guide = new View(this);
        GradientDrawable line = box(0);
        line.setStroke(dp(2), LIME);
        guide.setBackground(line);
        frame.addView(guide, new FrameLayout.LayoutParams(1, 1, Gravity.CENTER));
        scanner.addOnLayoutChangeListener((v,l,t,r,b,ol,ot,or,ob) -> {
            int side = Math.min(dp(320), Math.min(r-l, b-t) * 2 / 3);
            guide.setLayoutParams(new FrameLayout.LayoutParams(side, side, Gravity.CENTER));
        });
        FrameLayout.LayoutParams top = new FrameLayout.LayoutParams(-1, dp(52), Gravity.TOP);
        top.setMargins(dp(14), dp(10), dp(14), 0);
        frame.addView(hint, top);
        Button cancel = new Button(this);
        cancel.setText(tr("Cancel", "لغو"));
        cancel.setTextColor(BG);
        cancel.setBackground(box(LIME));
        cancel.setOnClickListener(v -> showConnect());
        FrameLayout.LayoutParams bottom = new FrameLayout.LayoutParams(dp(140), dp(48),
            Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL);
        bottom.bottomMargin = dp(12);
        frame.addView(cancel, bottom);
    }

    private void showConnect() {
        stopScan();
        frame.removeAllViews();
        if (controller != null) {
            controller.destroy();
            controller = null;
        }
        ScrollView scroll = new ScrollView(this);
        scroll.setFillViewport(true);
        frame.addView(scroll);
        LinearLayout form = new LinearLayout(this);
        form.setOrientation(LinearLayout.VERTICAL);
        form.setGravity(Gravity.CENTER_VERTICAL);
        form.setLayoutDirection(fa ? View.LAYOUT_DIRECTION_RTL : View.LAYOUT_DIRECTION_LTR);
        form.setPadding(dp(24), dp(12), dp(24), dp(12));
        scroll.addView(form);
        ImageView icon = new ImageView(this);
        icon.setImageResource(R.drawable.icon);
        form.addView(icon, dp(58), dp(58));
        label(form, "PhoneDeck", 32, TEXT, 12);
        label(form, tr("Connect to your PC", "اتصال به کامپیوتر"), 21, LIME, 30);
        label(form, tr("Join the same Wi-Fi and scan the code on PhoneDeck for Windows.",
            "به شبکهٔ مشترک وصل شوید و کد PhoneDeck ویندوز را اسکن کنید."), 15, MUTED, 10);
        Button scanButton = new Button(this);
        scanButton.setText(tr("Scan QR code", "اسکن کد QR"));
        scanButton.setAllCaps(false);
        scanButton.setTextSize(18);
        scanButton.setTypeface(Typeface.DEFAULT_BOLD);
        scanButton.setTextColor(BG);
        scanButton.setBackground(box(LIME));
        scanButton.setOnClickListener(v -> requestScan());
        LinearLayout.LayoutParams scanParams = new LinearLayout.LayoutParams(-1, dp(58));
        scanParams.topMargin = dp(20);
        form.addView(scanButton, scanParams);
        label(form, tr("PC ADDRESS", "آدرس کامپیوتر"), 12, TEXT, 28);
        address = new EditText(this);
        address.setTextDirection(View.TEXT_DIRECTION_LTR);
        address.setGravity(Gravity.LEFT | Gravity.CENTER_VERTICAL);
        address.setBackground(box(0xff202328));
        address.setPadding(dp(16), 0, dp(16), 0);
        address.setSingleLine(true);
        address.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI);
        address.setImeOptions(EditorInfo.IME_ACTION_GO | EditorInfo.IME_FLAG_NO_PERSONALIZED_LEARNING);
        address.setHint("192.168.1.20:47831");
        address.setHintTextColor(MUTED);
        address.setTextColor(TEXT);
        address.setText(getPreferences(0).getString("pc", ""));
        address.setOnEditorActionListener((v, action, event) -> {
            if (action != EditorInfo.IME_ACTION_GO) return false;
            connect();
            return true;
        });
        LinearLayout.LayoutParams field = new LinearLayout.LayoutParams(-1, dp(58));
        field.topMargin = dp(10);
        form.addView(address, field);
        Button button = new Button(this);
        button.setText(tr("Connect   →", "اتصال"));
        button.setAllCaps(false);
        button.setTextSize(17);
        button.setTextColor(LIME);
        button.setTypeface(Typeface.DEFAULT_BOLD);
        button.setBackground(box(0xff263026));
        button.setOnClickListener(v -> connect());
        LinearLayout.LayoutParams action = new LinearLayout.LayoutParams(-1, dp(56));
        action.topMargin = dp(16);
        form.addView(button, action);
        label(form, tr("Trusted networks only. Check both six-digit codes before approving.",
            "فقط در شبکهٔ مورد اعتماد و پس از تطبیق کد شش‌رقمی تأیید کنید."), 13, MUTED, 22);
    }

    @android.annotation.SuppressLint("SetJavaScriptEnabled")
    private void connect() {
        final Endpoint pc;
        try {
            pc = new Endpoint(address.getText().toString());
        } catch (IllegalArgumentException ex) {
            address.setError(tr("Enter a private IPv4 address and optional port",
                "آدرس IPv4 خصوصی و در صورت نیاز پورت را وارد کنید"));
            return;
        }
        getSystemService(InputMethodManager.class).hideSoftInputFromWindow(address.getWindowToken(), 0);
        getPreferences(0).edit().putString("pc", pc.origin.substring(7)).apply();
        frame.removeAllViews();
        controller = new WebView(this);
        controller.setBackgroundColor(BG);
        controller.setKeepScreenOn(true);
        WebSettings settings = controller.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        settings.setJavaScriptEnabled(true);
        controller.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) {
                return true;
            }

            // Allow the selected host's controller files only. WebSocket traffic stays in WebView.
            @Override public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest r) {
                String url = r.getUrl().toString().split("#", 2)[0];
                if ("GET".equals(r.getMethod()) && url.startsWith(pc.origin + "/")) {
                    switch (url.substring(pc.origin.length())) {
                        case "/": case "/phone.js": case "/app.css":
                        case "/icon.png": case "/inter.woff2":
                            return null;
                    }
                }
                return new WebResourceResponse("text/plain", "UTF-8", new ByteArrayInputStream(new byte[0]));
            }

            @Override public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (!request.isForMainFrame() || controller != view) return;
                view.post(() -> {
                    if (controller != view) return;
                    showConnect();
                    address.setError(tr("Check Wi-Fi, PC address and PhoneDeck on Windows",
                        "شبکه، آدرس و اجرای برنامه در ویندوز را بررسی کنید"));
                });
            }
        });
        frame.addView(controller);
        controller.loadUrl(pc.url);
    }

    private void goBack() {
        if (controller == null && scanner == null) finish();
        else showConnect();
    }

    @Override public void onBackPressed() { goBack(); }

    @Override protected void onStop() {
        if (controller != null || scanner != null) showConnect();
        super.onStop();
    }

    @Override protected void onPause() {
        if (scanner != null) showConnect();
        super.onPause();
    }

    @Override protected void onDestroy() {
        stopScan();
        frame.removeAllViews();
        if (controller != null) controller.destroy();
        super.onDestroy();
    }
}
