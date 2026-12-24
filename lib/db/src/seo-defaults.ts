/**
 * Canonical list of fixed public routes that get editable SEO metadata,
 * with sensible defaults. Shared by the seed script and the API server so
 * that unedited pages still return meaningful titles/descriptions.
 */
export type PageMetaDefault = {
  path: string;
  title: string;
  description: string;
};

export const staticPageMetaDefaults: PageMetaDefault[] = [
  {
    path: "/",
    title: "Long Money Concepts — Abundance Blueprint by La'Toya Ray, CPA",
    description:
      "Long Money Concepts by La'Toya Ray, CPA — home of Abundance Blueprint, a memoir-driven guide to healing the story beneath spending, debt, hustle, and financial exhaustion.",
  },
  {
    path: "/about",
    title: "About La'Toya Ray — CPA & Author | Long Money Concepts",
    description:
      "Meet La'Toya Ray, CPA, founder of Long Money Concepts — financial strategist, real estate investor, and author of Abundance Blueprint: A Journey to Financial Harmony.",
  },
  {
    path: "/book",
    title: "Abundance Blueprint: A Journey to Financial Harmony | Long Money Concepts",
    description:
      "Abundance Blueprint by La'Toya Ray, CPA is a memoir-driven guide to healing the emotional story beneath money, for people who know what to do but still struggle.",
  },
  {
    path: "/library",
    title: "The Long Money Library — Guides & Resources | Long Money Concepts",
    description:
      "Free crisis resources, the Weekly Money Pulse, guides, workshops, and merch from Long Money Concepts — tools that map back to the HEALS™ framework.",
  },
  {
    path: "/live",
    title: "Long Money Live — Free In-Person Events | Long Money Concepts",
    description:
      "Free in-person workshops, trainings, and book signings from Long Money Concepts — honest conversations about the money lessons we inherited.",
  },
  {
    path: "/host",
    title: "Host a Workshop | Long Money Concepts",
    description:
      "Request a Long Money Live workshop for your library, church, community group, or workplace.",
  },
  {
    path: "/seedsowers",
    title: "Seed Sowers | Long Money Concepts",
    description:
      "An invitation for readers, Circle members, friends, and former clients who want to pass forward what they learned, overcame, and received.",
  },
  {
    path: "/crisis",
    title: "Crisis Resources — Free Downloads | Long Money Concepts",
    description:
      "Free crisis stabilization resources from Long Money Concepts — download the Stabilization Roadmap and Crisis Stabilization Guide with no signup required.",
  },
  {
    path: "/work-with-me",
    title: "Work With Me — HEALS™ Services | Long Money Concepts",
    description:
      "Live Cohort, 1:1 Financial Wellness Reset, Advisory Membership, and Strategic Intensives from Long Money Concepts — built on the HEALS™ Method.",
  },
  {
    path: "/client-login",
    title: "Client Login — The Long Money Table | Long Money Concepts",
    description:
      "Sign in to The Long Money Table, the Long Money Concepts coaching portal for resources, notes, and progress tracking.",
  },
  {
    path: "/financial-wellness-reset",
    title: "The Financial Wellness Reset | Long Money Concepts",
    description:
      "A 12-week, one-on-one guided experience from Long Money Concepts built on the HEALS™ Method — moving you from where you are now into real, structural financial change.",
  },
  {
    path: "/cash-flow-intensive",
    title: "The Cash Flow Intensive | Long Money Concepts",
    description:
      "Financial triage for your business and household — a full year of real cash flow mapped, with live support from La'Toya Ray, CPA.",
  },
  {
    path: "/readiness-assessment",
    title: "Readiness Assessment | Long Money Concepts",
    description:
      "A quick check to see where you're starting from — and which Long Money Concepts offering fits next.",
  },
  {
    path: "/contact",
    title: "Contact La'Toya Ray, CPA | Long Money Concepts",
    description:
      "Reach La'Toya Ray, CPA and Long Money Concepts for speaking, bulk book orders, press, and collaboration.",
  },
  {
    path: "/circle",
    title: "The Long Money Circle — Free Community | Long Money Concepts",
    description:
      "Join the Long Money Circle, a free community hosted by La'Toya Ray, CPA, for honest conversations about financial healing and wellness.",
  },
  {
    path: "/okayinaire",
    title: "okayinaire — a new word from Long Money Concepts",
    description:
      "okayinaire (n.): someone whose investments cover their basic bills, so they work by choice, not for survival. Financially comfortable, not necessarily rich.",
  },
  {
    path: "/letter",
    title: "The Long Money Letter | Long Money Concepts",
    description:
      "There's more to money than numbers. Explore the stories behind our financial decisions, the lessons that shape our habits, and the journey toward Financial Harmony.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Long Money Concepts",
    description:
      "How Long Money Concepts and La'Toya Ray, CPA collect, use, and protect your personal information.",
  },
  {
    path: "/terms",
    title: "Terms of Service | Long Money Concepts",
    description:
      "The terms and conditions for using the Long Money Concepts website by La'Toya Ray, CPA.",
  },
];

export const staticPageMetaPaths: string[] = staticPageMetaDefaults.map(
  (entry) => entry.path,
);

export function getPageMetaDefault(path: string): PageMetaDefault | undefined {
  return staticPageMetaDefaults.find((entry) => entry.path === path);
}
