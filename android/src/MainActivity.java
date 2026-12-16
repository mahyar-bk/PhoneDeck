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
        frame.setOnApplyWindowInsetsListener((v, insets) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets edges = insets.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(edges.left, edges.top, edges.right, edges.bottom);
            }
            return insets;
        });
        setContentView(frame);
        if (Build.VERSION.SDK_INT >= 33)
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::goBack);
        showConnect();
        if (Intent.ACTION_SEND.equals(getIntent().getAction())) {
            String shared = getIntent().getStringExtra(Intent.EXTRA_TEXT);
            if (shared != null && shared.length() < 150) address.setText(shared);
        }
    }

    private void showConnect() {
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
        form.setPadding(dp(26), dp(28), dp(26), dp(28));
        scroll.addView(form);
        ImageView icon = new ImageView(this);
        icon.setImageResource(R.drawable.icon);
        form.addView(icon, dp(58), dp(58));
        label(form, "PhoneDeck", 32, TEXT, 12);
        label(form, tr("Connect to your PC", "اتصال به کامپیوتر"), 21, LIME, 30);
        label(form, tr("On the same Wi-Fi, enter the address below the QR code on Windows or share the QR link to PhoneDeck.",
            "در شبکهٔ مشترک، آدرس زیر کد QR ویندوز را وارد کنید یا لینک آن را با PhoneDeck به اشتراک بگذارید."), 15, MUTED, 10);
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
        button.setTextColor(BG);
        button.setTypeface(Typeface.DEFAULT_BOLD);
        button.setBackground(box(LIME));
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
        if (controller == null) finish();
        else showConnect();
    }

    @Override public void onBackPressed() { goBack(); }

    @Override protected void onStop() {
        if (controller != null) showConnect();
        super.onStop();
    }

    @Override protected void onDestroy() {
        frame.removeAllViews();
        if (controller != null) controller.destroy();
        super.onDestroy();
    }
}
