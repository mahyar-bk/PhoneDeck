package io.github.mahyarbk.phonedeck;

import android.app.Activity;
import android.graphics.*;
import android.hardware.Camera;
import android.view.TextureView;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@SuppressWarnings("deprecation")
final class Scanner extends TextureView implements TextureView.SurfaceTextureListener {
    interface Listener {
        void result(Scanner source, String value);
    }

    private final Listener listener;
    private final Activity owner;
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    private Camera camera;
    private int orientation, width, height;
    private boolean closed;

    Scanner(Activity activity, Listener listener) {
        super(activity);
        this.listener = listener;
        owner = activity;
        setSurfaceTextureListener(this);
        setKeepScreenOn(true);
    }

    @Override public void onSurfaceTextureAvailable(SurfaceTexture texture, int w, int h) {
        if (closed) return;
        try {
            Camera.CameraInfo info = new Camera.CameraInfo();
            int id = 0;
            while (id < Camera.getNumberOfCameras()) {
                Camera.getCameraInfo(id, info);
                if (info.facing == Camera.CameraInfo.CAMERA_FACING_BACK) break;
                id++;
            }
            camera = Camera.open(id);
            orientation = info.orientation;
            Camera.Parameters params = camera.getParameters();
            Camera.Size best = params.getPreviewSize();
            for (Camera.Size size : params.getSupportedPreviewSizes()) {
                if (Math.abs(size.width - 1280) < Math.abs(best.width - 1280)) best = size;
            }
            width = best.width;
            height = best.height;
            params.setPreviewSize(width, height);
            params.setPreviewFormat(ImageFormat.NV21);
            if (params.getSupportedFocusModes().contains(Camera.Parameters.FOCUS_MODE_CONTINUOUS_PICTURE))
                params.setFocusMode(Camera.Parameters.FOCUS_MODE_CONTINUOUS_PICTURE);
            camera.setParameters(params);
            transform(w, h);
            camera.setPreviewTexture(texture);
            camera.startPreview();
            nextFrame();
        } catch (Exception ex) {
            fail();
        }
    }

    private void transform(int w, int h) {
        int rotation = (orientation + 360 - owner.getWindowManager().getDefaultDisplay().getRotation() * 90) % 360;
        camera.setDisplayOrientation(rotation);
        float ratio = rotation % 180 == 0 ? (float) width / height : (float) height / width;
        float scale = ratio * h / w;
        Matrix matrix = new Matrix();
        matrix.setScale(Math.max(1f, scale), Math.max(1f, 1f / scale), w / 2f, h / 2f);
        setTransform(matrix);
    }

    private void nextFrame() {
        if (closed || camera == null) return;
        try {
            camera.setOneShotPreviewCallback((bytes, source) -> {
                if (closed || source != camera) return;
                worker.execute(() -> {
                    String result = PairingQr.decode(bytes, width, height);
                    post(() -> {
                        if (closed || source != camera) return;
                        if (result != null) listener.result(this, result);
                        if (!closed) postDelayed(this::nextFrame, 100);
                    });
                });
            });
        } catch (RuntimeException ex) {
            fail();
        }
    }

    private void fail() {
        close();
        post(() -> listener.result(this, null));
    }

    void close() {
        closed = true;
        worker.shutdownNow();
        if (camera != null) {
            try { camera.stopPreview(); } catch (RuntimeException ignored) { }
            camera.release();
            camera = null;
        }
    }

    @Override public boolean onSurfaceTextureDestroyed(SurfaceTexture texture) {
        if (!closed) fail();
        return true;
    }

    @Override public void onSurfaceTextureSizeChanged(SurfaceTexture texture, int w, int h) {
        if (!closed && camera != null) {
            try { transform(w, h); } catch (RuntimeException ex) { fail(); }
        }
    }
    @Override public void onSurfaceTextureUpdated(SurfaceTexture texture) { }
}
