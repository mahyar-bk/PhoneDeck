package io.github.mahyarbk.phonedeck;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

final class Endpoint {
    private static final Pattern ADDRESS = Pattern.compile(
        "(?:http://)?([0-9]{1,3}(?:\\.[0-9]{1,3}){3})(?::([1-9][0-9]{0,4}))?/?(#[0-9a-f]{64})?");
    final String origin, url;

    Endpoint(String input) {
        Matcher m = ADDRESS.matcher(input.trim());
        if (!m.matches()) throw new IllegalArgumentException();
        String[] parts = m.group(1).split("\\.");
        for (String p : parts)
            if (Integer.parseInt(p) > 255 || (p.length() > 1 && p.startsWith("0")))
                throw new IllegalArgumentException();
        int a = Integer.parseInt(parts[0]), b = Integer.parseInt(parts[1]);
        if (!(a == 10 || (a == 192 && b == 168) || (a == 172 && b >= 16 && b <= 31)))
            throw new IllegalArgumentException();
        int port = m.group(2) == null ? 47831 : Integer.parseInt(m.group(2));
        if (port < 1024 || port > 65535) throw new IllegalArgumentException();
        origin = "http://" + m.group(1) + ":" + port;
        url = origin + "/" + (m.group(3) == null ? "" : m.group(3));
    }
}
