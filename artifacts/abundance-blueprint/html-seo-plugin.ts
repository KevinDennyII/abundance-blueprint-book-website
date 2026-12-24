import { readFileSync } from "node:fs";
import path from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { Plugin, PreviewServer, ViteDevServer } from "vite";
import {
  apiOriginFromRequest,
  applyHtmlSeo,
  resolveHtmlSeo,
} from "./html-seo";

function requestPathname(req: IncomingMessage): string {
  return new URL(req.url ?? "/", "http://localhost").pathname;
}

function isHtmlNavigation(req: IncomingMessage): boolean {
  const method = req.method ?? "GET";
  if (method !== "GET" && method !== "HEAD") return false;

  const pathname = requestPathname(req);
  if (pathname.startsWith("/api")) return false;
  if (pathname.startsWith("/@") || pathname.startsWith("/src/")) return false;
  if (pathname.startsWith("/node_modules")) return false;

  const lastSegment = pathname.split("/").pop() ?? "";
  if (lastSegment.includes(".")) return false;

  const accept = req.headers.accept ?? "";
  if (accept && !accept.includes("text/html") && !accept.includes("*/*")) {
    return false;
  }
  return true;
}

async function sendHtml(
  req: IncomingMessage,
  res: ServerResponse,
  html: string,
) {
  const seo = await resolveHtmlSeo(
    requestPathname(req),
    apiOriginFromRequest(req.headers.host),
  );
  const body = applyHtmlSeo(html, seo);
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache");
  if ((req.method ?? "GET") === "HEAD") {
    res.end();
    return;
  }
  res.end(body);
}

function attachDev(server: ViteDevServer, indexPath: string) {
  server.middlewares.use(async (req, res, next) => {
    if (!isHtmlNavigation(req)) {
      next();
      return;
    }

    try {
      const raw = readFileSync(indexPath, "utf8");
      const transformed = await server.transformIndexHtml(req.url ?? "/", raw);
      await sendHtml(req, res, transformed);
    } catch (error) {
      next(error);
    }
  });
}

function attachPreview(server: PreviewServer, indexPath: string) {
  server.middlewares.use(async (req, res, next) => {
    if (!isHtmlNavigation(req)) {
      next();
      return;
    }

    try {
      const html = readFileSync(indexPath, "utf8");
      await sendHtml(req, res, html);
    } catch (error) {
      next(error);
    }
  });
}

/** Serve route-specific canonical / OG tags in the first HTML response. */
export function htmlSeoPlugin(): Plugin {
  const root = path.resolve(import.meta.dirname);
  const devIndex = path.join(root, "index.html");
  const previewIndex = path.join(root, "dist/public/index.html");

  return {
    name: "html-seo",
    configureServer(server) {
      attachDev(server, devIndex);
    },
    configurePreviewServer(server) {
      attachPreview(server, previewIndex);
    },
  };
}
