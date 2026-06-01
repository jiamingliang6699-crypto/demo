package com.jmcode;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.Map;

public class Main {
    private static final int PORT = 8000;
    private static final Map<String, String> MIME_TYPES = Map.of(
            ".html", "text/html; charset=utf-8",
            ".css", "text/css; charset=utf-8",
            ".js", "text/javascript; charset=utf-8",
            ".json", "application/json; charset=utf-8",
            ".png", "image/png",
            ".svg", "image/svg+xml; charset=utf-8"
    );

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        server.createContext("/", Main::serveStaticResource);
        server.setExecutor(null);
        server.start();
        System.out.println("Snake game is running at http://localhost:" + PORT);
    }

    private static void serveStaticResource(HttpExchange exchange) throws IOException {
        if (!"GET".equalsIgnoreCase(exchange.getRequestMethod())) {
            send(exchange, 405, "Method not allowed", "text/plain; charset=utf-8");
            return;
        }

        String requestPath = exchange.getRequestURI().getPath();
        String resourcePath = normalizePath(requestPath);

        try (InputStream input = Main.class.getResourceAsStream(resourcePath)) {
            if (input == null) {
                send(exchange, 404, "Not found", "text/plain; charset=utf-8");
                return;
            }

            byte[] body = input.readAllBytes();
            exchange.getResponseHeaders().set("Content-Type", contentType(resourcePath));
            exchange.sendResponseHeaders(200, body.length);
            try (OutputStream output = exchange.getResponseBody()) {
                output.write(body);
            }
        }
    }

    private static String normalizePath(String requestPath) {
        String path = requestPath == null || "/".equals(requestPath) ? "/index.html" : requestPath;
        path = path.replace('\\', '/');
        if (path.contains("..")) {
            return "/404";
        }
        return "/static" + path;
    }

    private static String contentType(String resourcePath) {
        return MIME_TYPES.entrySet().stream()
                .filter(entry -> resourcePath.endsWith(entry.getKey()))
                .map(Map.Entry::getValue)
                .findFirst()
                .orElse("application/octet-stream");
    }

    private static void send(HttpExchange exchange, int status, String message, String contentType) throws IOException {
        byte[] body = message.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", contentType);
        exchange.sendResponseHeaders(status, body.length);
        try (OutputStream output = exchange.getResponseBody()) {
            output.write(body);
        }
    }
}
