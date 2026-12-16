package io.github.mahyarbk.phonedeck;

import com.google.zxing.BinaryBitmap;
import com.google.zxing.PlanarYUVLuminanceSource;
import com.google.zxing.ReaderException;
import com.google.zxing.common.HybridBinarizer;
import com.google.zxing.qrcode.QRCodeReader;

final class PairingQr {
    static String decode(byte[] yuv, int width, int height) {
        if (yuv == null || yuv.length < width * height) return null;
        int n = Math.min(width, height);
        PlanarYUVLuminanceSource square = new PlanarYUVLuminanceSource(yuv,
            width, height, (width - n) / 2, (height - n) / 2, n, n, false);
        try {
            String text = new QRCodeReader().decode(new BinaryBitmap(new HybridBinarizer(square))).getText();
            return valid(text) ? text : "";
        } catch (ReaderException | RuntimeException ignored) {
            return null;
        }
    }

    static boolean valid(String text) {
        if (text == null || text.length() > 110 || !text.contains("/#")) return false;
        try {
            return text.equals(new Endpoint(text).url);
        } catch (IllegalArgumentException ex) {
            return false;
        }
    }
}
