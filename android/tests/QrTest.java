package io.github.mahyarbk.phonedeck;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import java.util.Arrays;

public class QrTest {
    public static void main(String[] args) throws Exception {
        String url = "http://192.168.1.15:47831/#" + "c9".repeat(32);
        for (String invalid : new String[]{"http://10.0.0.1:47831", "https://example.com",
            url + "a", url.replace("192.168", "8.8"), url.replace("47831", "80")})
            if (PairingQr.valid(invalid)) throw new AssertionError(invalid);
        byte[] frame = new byte[1280 * 720];
        Arrays.fill(frame, (byte) 240);
        if (PairingQr.decode(frame, 1280, 720) != null) throw new AssertionError();
        BitMatrix qr = new QRCodeWriter().encode(url, BarcodeFormat.QR_CODE, 360, 360);
        for (int angle = 0; angle < 4; angle++) {
            for (int y = 0; y < 360; y++)
                for (int x = 0; x < 360; x++)
                    frame[(y+180)*1280+460+x] = (byte)(qr.get(x,y) ? 18 : 240);
            if (!url.equals(PairingQr.decode(frame,1280,720))) throw new AssertionError(angle);
            qr.rotate90();
        }
        System.out.println("QR validation and four rotations passed");
    }
}
