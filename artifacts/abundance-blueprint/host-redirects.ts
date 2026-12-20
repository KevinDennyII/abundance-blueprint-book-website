import type { IncomingMessage, ServerResponse } from "node:http";
import type { Plugin, PreviewServer, ViteDevServer } from "vite";

type HostRedirect = {
  path: string;
  location: string;
  status: 301 | 302;
};

function optionalUrl(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

/** Host-level short links. SPA fallbacks live in App.tsx for hosts without this middleware. */
export const HOST_REDIRECTS: HostRedirect[] = [
  {
    path: "/free",
    location: optionalUrl(
      process.env.VITE_FREE_REDIRECT_URL,
      "https://letter.longmoneyconcepts.com/free",
    ),
    /** Temporary so the QR destination can change without reprinting. */
    status: 302,
  },
  {
    path: "/pulse-signup",
    location: optionalUrl(
      process.env.VITE_PULSE_SIGNUP_URL,
      "https://letter.longmoneyconcepts.com/pulse-signup",
    ),
    status: 301,
  },
];

function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function applyHostRedirects(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
) {
  const method = req.method ?? "GET";
  if (method !== "GET" && method !== "HEAD") {
    next();
    return;
  }

  const parsed = new URL(req.url ?? "/", "http://localhost");
  const match = HOST_REDIRECTS.find(
    (rule) => rule.path === normalizePath(parsed.pathname),
  );
  if (!match) {
    next();
    return;
  }

  const destination = new URL(match.location);
  destination.search = parsed.search;

  res.statusCode = match.status;
  res.setHeader("Location", destination.toString());
  if (match.status === 302) {
    res.setHeader("Cache-Control", "no-store");
  }
  res.end();
}

function attach(server: ViteDevServer | PreviewServer) {
  server.middlewares.use(applyHostRedirects);
}

export function hostRedirectsPlugin(): Plugin {
  return {
    name: "host-redirects",
    configureServer: attach,
    configurePreviewServer: attach,
  };
}
