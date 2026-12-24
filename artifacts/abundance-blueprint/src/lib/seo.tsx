import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { fetchPublicSeo, type PublicPageSeo } from "@/lib/blog-api";
import {
  AUTHOR_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  STATIC_PAGE_META,
  absoluteUrl,
  normalizePathname,
} from "@/lib/page-meta-defaults";
import { INSTAGRAM_URL } from "@/lib/social";

export {
  AUTHOR_NAME,
  BOOK_TITLE,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  STATIC_PAGE_META,
  absoluteUrl,
} from "@/lib/page-meta-defaults";

type SeoContextValue = { pages: Record<string, PublicPageSeo> };

const SeoContext = createContext<SeoContextValue>({ pages: STATIC_PAGE_META });

function browserPathname(): string {
  if (typeof window === "undefined") return "/";
  return normalizePathname(window.location.pathname || "/");
}

function upsertNamedMeta(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[name="${name}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertPropertyMeta(property: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[property="${property}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        sameAs: [INSTAGRAM_URL],
        founder: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "La'Toya Ray",
        jobTitle: "CPA",
        url: absoluteUrl("/about"),
        worksFor: { "@id": `${SITE_URL}/#organization` },
        sameAs: [INSTAGRAM_URL],
        description:
          "CPA, founder of Long Money Concepts, and author of Abundance Blueprint: A Journey to Financial Harmony.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "Book",
        "@id": `${SITE_URL}/#book`,
        name: "Abundance Blueprint: A Journey to Financial Harmony",
        alternateName: "Abundance Blueprint",
        author: { "@id": `${SITE_URL}/#person` },
        url: absoluteUrl("/book"),
        description:
          "A memoir-driven guide to healing the emotional story beneath spending, debt, hustle, and financial exhaustion.",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

function applyMeta({
  title,
  description,
  robots,
  canonicalPath,
  ogImage,
}: {
  title: string;
  description: string;
  robots: string;
  canonicalPath: string;
  ogImage: string;
}) {
  const url = absoluteUrl(canonicalPath);

  document.title = title;
  upsertNamedMeta("description", description);
  upsertNamedMeta("robots", robots);
  upsertNamedMeta("author", AUTHOR_NAME);

  upsertLink("canonical", url);

  upsertPropertyMeta("og:title", title);
  upsertPropertyMeta("og:description", description);
  upsertPropertyMeta("og:type", "website");
  upsertPropertyMeta("og:url", url);
  upsertPropertyMeta("og:image", ogImage);
  upsertPropertyMeta("og:site_name", SITE_NAME);
  upsertPropertyMeta("og:locale", "en_US");

  upsertNamedMeta("twitter:card", "summary_large_image");
  upsertNamedMeta("twitter:title", title);
  upsertNamedMeta("twitter:description", description);
  upsertNamedMeta("twitter:image", ogImage);
}

/**
 * Injects Organization / Person / Book / WebSite JSON-LD once for the whole app,
 * and loads editable page SEO from the API when available.
 */
export function SeoProvider({ children }: { children: ReactNode }) {
  const [pages, setPages] =
    useState<Record<string, PublicPageSeo>>(STATIC_PAGE_META);

  useEffect(() => {
    upsertJsonLd("ld-json-site", siteJsonLd());
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const result = await fetchPublicSeo();
      if (cancelled || !result.ok) return;
      const merged = { ...STATIC_PAGE_META };
      for (const [path, value] of Object.entries(result.data.pages)) {
        merged[path] = {
          title: value.title || merged[path]?.title || DEFAULT_TITLE,
          description:
            value.description ||
            merged[path]?.description ||
            DEFAULT_DESCRIPTION,
        };
      }
      setPages(merged);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return <SeoContext.Provider value={{ pages }}>{children}</SeoContext.Provider>;
}

/**
 * Sets the document title and meta tags for the current page. Resolution order:
 * explicit prop -> SEO context (by path) -> static fallback -> site default.
 * Renders nothing.
 */
export function PageMeta({
  path,
  title,
  description,
  canonicalPath,
  ogImage,
  noindex = false,
}: {
  path?: string;
  title?: string;
  description?: string;
  /** Absolute path used for canonical / og:url. Defaults to `path` or the current URL. */
  canonicalPath?: string;
  ogImage?: string;
  noindex?: boolean;
}) {
  const { pages } = useContext(SeoContext);
  const fromMap = path ? (pages[path] ?? STATIC_PAGE_META[path]) : undefined;

  const finalTitle =
    (title && title.trim()) || fromMap?.title || DEFAULT_TITLE;
  const finalDescription =
    (description && description.trim()) ||
    fromMap?.description ||
    DEFAULT_DESCRIPTION;
  const robots = noindex ? "noindex, nofollow" : "index, follow";
  const finalCanonical = canonicalPath || path || browserPathname();
  const finalOgImage = ogImage?.trim() || DEFAULT_OG_IMAGE;

  useEffect(() => {
    applyMeta({
      title: finalTitle,
      description: finalDescription,
      robots,
      canonicalPath: finalCanonical,
      ogImage: finalOgImage,
    });
  }, [finalTitle, finalDescription, robots, finalCanonical, finalOgImage]);

  return null;
}
