import {
  CANONICAL_PATH_ALIASES,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  NOINDEX_PATHS,
  SITE_NAME,
  STATIC_PAGE_META,
  absoluteUrl,
  normalizePathname,
  type PublicPageSeo,
} from "./src/lib/page-meta-defaults";

export type ResolvedHtmlSeo = {
  title: string;
  description: string;
  canonicalPath: string;
  robots: string;
};

const LETTER_POST_PATH = /^\/letter\/([^/]+)$/;
const SEO_CACHE_MS = 60_000;

type SeoCache = {
  expiresAt: number;
  pages: Record<string, PublicPageSeo>;
};

let seoCache: SeoCache | null = null;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;");
}

function replaceTag(
  html: string,
  pattern: RegExp,
  replacement: string,
): string {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

export function resolveStaticHtmlSeo(pathname: string): ResolvedHtmlSeo {
  const path = normalizePathname(pathname);
  const canonicalPath = CANONICAL_PATH_ALIASES[path] ?? path;
  const letterPost = LETTER_POST_PATH.exec(path);

  if (path.startsWith("/admin")) {
    return {
      title: `Admin · ${SITE_NAME}`,
      description: DEFAULT_DESCRIPTION,
      canonicalPath: path,
      robots: "noindex, nofollow",
    };
  }

  if (letterPost) {
    const letter = STATIC_PAGE_META["/letter"];
    return {
      title: letter?.title ?? DEFAULT_TITLE,
      description: letter?.description ?? DEFAULT_DESCRIPTION,
      canonicalPath: path,
      robots: "index, follow",
    };
  }

  const known = STATIC_PAGE_META[canonicalPath];
  if (known) {
    return {
      title: known.title,
      description: known.description,
      canonicalPath,
      robots: NOINDEX_PATHS.has(canonicalPath)
        ? "noindex, nofollow"
        : "index, follow",
    };
  }

  return {
    title: `Page not found | ${SITE_NAME}`,
    description: DEFAULT_DESCRIPTION,
    canonicalPath: path,
    robots: "noindex, nofollow",
  };
}

export function applyHtmlSeo(html: string, seo: ResolvedHtmlSeo): string {
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);
  const url = escapeHtml(absoluteUrl(seo.canonicalPath));
  const robots = escapeHtml(seo.robots);

  let next = html;
  next = replaceTag(next, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  next = replaceTag(
    next,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${description}" />`,
  );
  next = replaceTag(
    next,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${robots}" />`,
  );
  next = replaceTag(
    next,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${url}" />`,
  );
  next = replaceTag(
    next,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${title}" />`,
  );
  next = replaceTag(
    next,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${description}" />`,
  );
  next = replaceTag(
    next,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${url}" />`,
  );
  next = replaceTag(
    next,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${title}" />`,
  );
  next = replaceTag(
    next,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${description}" />`,
  );
  return next;
}

async function fetchJson(url: string): Promise<unknown | null> {
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(1500),
    });
    if (!response.ok) return null;
    return (await response.json()) as unknown;
  } catch {
    return null;
  }
}

async function loadPublicSeoPages(
  apiOrigin: string,
): Promise<Record<string, PublicPageSeo>> {
  const now = Date.now();
  if (seoCache && seoCache.expiresAt > now) return seoCache.pages;

  const payload = await fetchJson(`${apiOrigin}/api/seo`);
  const pages =
    payload &&
    typeof payload === "object" &&
    "pages" in payload &&
    payload.pages &&
    typeof payload.pages === "object"
      ? (payload.pages as Record<string, PublicPageSeo>)
      : {};

  seoCache = { expiresAt: now + SEO_CACHE_MS, pages };
  return pages;
}

async function loadLetterPostSeo(
  apiOrigin: string,
  slug: string,
): Promise<PublicPageSeo | null> {
  const payload = await fetchJson(
    `${apiOrigin}/api/posts/${encodeURIComponent(slug)}`,
  );
  if (!payload || typeof payload !== "object" || !("post" in payload)) {
    return null;
  }
  const post = payload.post as {
    title?: string;
    excerpt?: string;
    metaTitle?: string | null;
    metaDescription?: string | null;
  } | null;
  if (!post?.title) return null;
  return {
    title: post.metaTitle?.trim() || `${post.title} | ${SITE_NAME}`,
    description:
      post.metaDescription?.trim() ||
      post.excerpt?.trim() ||
      DEFAULT_DESCRIPTION,
  };
}

export async function resolveHtmlSeo(
  pathname: string,
  apiOrigin?: string,
): Promise<ResolvedHtmlSeo> {
  const seo = resolveStaticHtmlSeo(pathname);
  if (!apiOrigin) return seo;

  const path = normalizePathname(pathname);
  const letterPost = LETTER_POST_PATH.exec(path);
  if (letterPost?.[1]) {
    const postSeo = await loadLetterPostSeo(apiOrigin, letterPost[1]);
    if (postSeo) {
      return { ...seo, title: postSeo.title, description: postSeo.description };
    }
    return seo;
  }

  const pages = await loadPublicSeoPages(apiOrigin);
  const fromApi = pages[seo.canonicalPath];
  if (fromApi?.title && fromApi?.description) {
    return {
      ...seo,
      title: fromApi.title,
      description: fromApi.description,
    };
  }
  return seo;
}

export function apiOriginFromRequest(hostHeader: string | undefined): string | undefined {
  const host = hostHeader?.trim();
  if (!host) return undefined;
  const isLocal =
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    host.startsWith("[::1]");
  return `${isLocal ? "http" : "https"}://${host}`;
}
