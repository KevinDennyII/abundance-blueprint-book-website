import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
import { hostRedirectsPlugin } from "./host-redirects";
import { htmlSeoPlugin } from "./html-seo-plugin";

const rawPort = process.env.PORT;

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH;

if (!basePath) {
  throw new Error(
    "BASE_PATH environment variable is required but was not provided.",
  );
}

/**
 * Security headers for Replit production (`vite preview` / `pnpm run serve`)
 * and local Vite dev. Covers Library Shopify embeds, Live Spotify/YouTube
 * podcast iframes, CoachAccountable, GA, fonts, and
 * crisis PDFs. script-src keeps 'unsafe-inline' for the GA bootstrap in
 * index.html.
 */
const securityHeaders: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(self)",
  "Content-Security-Policy": [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'self'",
    "script-src 'self' 'unsafe-inline' https://sdks.shopifycdn.com https://www.googletagmanager.com https://www.google-analytics.com https://www.coachaccountable.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https:",
    "connect-src 'self' https://*.myshopify.com https://cdn.shopify.com https://www.google-analytics.com https://www.googletagmanager.com https://region1.google-analytics.com https://api.web3forms.com https://www.coachaccountable.com",
    "frame-src 'self' https://*.myshopify.com https://sdks.shopifycdn.com https://shop.app https://*.shopify.com https://www.coachaccountable.com https://open.spotify.com https://www.youtube.com https://youtube.com https://www.youtube-nocookie.com",
    "form-action 'self' https://*.myshopify.com https://*.kit.com https://api.web3forms.com https://www.coachaccountable.com",
    "upgrade-insecure-requests",
  ].join("; "),
};

export default defineConfig({
  base: basePath,
  plugins: [
    hostRedirectsPlugin(),
    htmlSeoPlugin(),
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, ".."),
            }),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
    headers: securityHeaders,
    fs: {
      strict: true,
    },
    proxy: {
      "/api": {
        target: `http://localhost:${process.env.API_PORT ?? "5000"}`,
        changeOrigin: true,
      },
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    headers: securityHeaders,
  },
});
