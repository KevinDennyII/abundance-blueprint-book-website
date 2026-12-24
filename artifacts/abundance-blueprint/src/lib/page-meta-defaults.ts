export type PublicPageSeo = { title: string; description: string };

/** Canonical production origin — used for absolute URLs in meta, OG, and JSON-LD. */
export const SITE_URL = "https://www.longmoneyconcepts.com";
export const SITE_NAME = "Long Money Concepts";
export const BOOK_TITLE = "Abundance Blueprint";
export const AUTHOR_NAME = "La'Toya Ray, CPA";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph.jpg`;

export const DEFAULT_TITLE =
  "Long Money Concepts — Abundance Blueprint by La'Toya Ray, CPA";
export const DEFAULT_DESCRIPTION =
  "Long Money Concepts by La'Toya Ray, CPA — home of Abundance Blueprint, a memoir-driven guide to healing the story beneath spending, debt, hustle, and financial exhaustion.";

/**
 * Client-side fallbacks so the correct meta renders instantly on first paint,
 * before (or if) the /api/seo request resolves. The server value, once loaded,
 * takes precedence and reflects the client's edits in the admin dashboard.
 */
export const STATIC_PAGE_META: Record<string, PublicPageSeo> = {
  "/": { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  "/about": {
    title: "About La'Toya Ray — CPA & Author | Long Money Concepts",
    description:
      "Meet La'Toya Ray, CPA, founder of Long Money Concepts — financial strategist, real estate investor, and author of Abundance Blueprint: A Journey to Financial Harmony.",
  },
  "/book": {
    title:
      "Abundance Blueprint: A Journey to Financial Harmony | Long Money Concepts",
    description:
      "Abundance Blueprint by La'Toya Ray, CPA is a memoir-driven guide to healing the emotional story beneath money, for people who know what to do but still struggle.",
  },
  "/library": {
    title: "The Long Money Library — Guides & Resources | Long Money Concepts",
    description:
      "Free crisis resources, the Weekly Money Pulse, guides, workshops, and merch from Long Money Concepts — tools that map back to the HEALS™ framework.",
  },
  "/live": {
    title: "Long Money Live — Free In-Person Events | Long Money Concepts",
    description:
      "Free in-person workshops, trainings, and book signings from Long Money Concepts — honest conversations about the money lessons we inherited.",
  },
  "/host": {
    title: "Host a Workshop | Long Money Concepts",
    description:
      "Request a Long Money Live workshop for your library, church, community group, or workplace.",
  },
  "/seedsowers": {
    title: "Seed Sowers | Long Money Concepts",
    description:
      "An invitation for readers, Circle members, friends, and former clients who want to pass forward what they learned, overcame, and received.",
  },
  "/crisis": {
    title: "Crisis Resources — Free Downloads | Long Money Concepts",
    description:
      "Free crisis stabilization resources from Long Money Concepts — download the Stabilization Roadmap and Crisis Stabilization Guide with no signup required.",
  },
  "/work-with-me": {
    title: "Work With Me — HEALS™ Services | Long Money Concepts",
    description:
      "Live Cohort, 1:1 Financial Wellness Reset, Advisory Membership, and Strategic Intensives from Long Money Concepts — built on the HEALS™ Method.",
  },
  "/client-login": {
    title: "Client Login — The Long Money Table | Long Money Concepts",
    description:
      "Sign in to The Long Money Table, the Long Money Concepts coaching portal for resources, notes, and progress tracking.",
  },
  "/financial-wellness-reset": {
    title: "The Financial Wellness Reset | Long Money Concepts",
    description:
      "A 12-week, one-on-one guided experience from Long Money Concepts built on the HEALS™ Method — moving you from where you are now into real, structural financial change.",
  },
  "/cash-flow-intensive": {
    title: "The Cash Flow Intensive | Long Money Concepts",
    description:
      "Financial triage for your business and household — a full year of real cash flow mapped, with live support from La'Toya Ray, CPA.",
  },
  "/readiness-assessment": {
    title: "Readiness Assessment | Long Money Concepts",
    description:
      "A quick check to see where you're starting from — and which Long Money Concepts offering fits next.",
  },
  "/contact": {
    title: "Contact La'Toya Ray, CPA | Long Money Concepts",
    description:
      "Reach La'Toya Ray, CPA and Long Money Concepts for speaking, bulk book orders, press, and collaboration.",
  },
  "/circle": {
    title: "The Long Money Circle — Free Community | Long Money Concepts",
    description:
      "A free Facebook community for honest conversations about money, financial healing, and building Financial Harmony — led by La'Toya Ray, CPA.",
  },
  "/okayinaire": {
    title: "okayinaire — a new word from Long Money Concepts",
    description:
      "okayinaire (n.): someone whose investments cover their basic bills, so they work by choice, not for survival. Financially comfortable, not necessarily rich.",
  },
  "/pulse": {
    title: "The Weekly Money Pulse | Long Money Concepts",
    description:
      "A simple weekly money check-in for business owners and households — track income, tax set-asides, and your 13-week pattern.",
  },
  "/letter": {
    title: "The Long Money Letter | Long Money Concepts",
    description:
      "There's more to money than numbers. Explore the stories behind our financial decisions, the lessons that shape our habits, and the journey toward Financial Harmony.",
  },
  "/privacy": {
    title: "Privacy Policy | Long Money Concepts",
    description:
      "How Long Money Concepts and La'Toya Ray, CPA collect, use, and protect your personal information.",
  },
  "/terms": {
    title: "Terms of Service | Long Money Concepts",
    description:
      "The terms and conditions for using the Long Money Concepts website by La'Toya Ray, CPA.",
  },
};

/** SPA aliases that should advertise the destination page URL. */
export const CANONICAL_PATH_ALIASES: Record<string, string> = {
  "/shop": "/library",
  "/services": "/work-with-me",
};

export const NOINDEX_PATHS = new Set(["/pulse"]);

export function normalizePathname(pathname: string): string {
  if (!pathname) return "/";
  const withSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (withSlash.length > 1 && withSlash.endsWith("/")) {
    return withSlash.slice(0, -1);
  }
  return withSlash;
}

export function absoluteUrl(path = "/"): string {
  const normalized = normalizePathname(path);
  if (normalized === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${normalized}`;
}
