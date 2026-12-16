package io.github.mahyarbk.phonedeck;

public class EndpointTest {
    public static void main(String[] args) {
        String link = "http://172.31.5.6:6000/#" + "ab".repeat(32);
        if (!new Endpoint(link).url.equals(link)) throw new AssertionError();
        if (!new Endpoint(" 10.1.2.3 ").url.equals("http://10.1.2.3:47831/")) throw new AssertionError();
        new Endpoint("192.168.1.4:65535");
        for (String invalid : new String[] {"127.0.0.1", "172.32.0.1", "192.168.1.256",
                "10.0.0.1:80", "10.0.0.1:65536", "10.0.0.1/a", "10.0.0.1@evil.com",
                "10.0.0.1/#abc", "8.8.8.8", "file:///test", "http://010.0.0.1"}) {
            try { new Endpoint(invalid); throw new AssertionError(invalid); }
            catch (IllegalArgumentException expected) { }
        }
        System.out.println("Endpoint tests passed");
    }
}
