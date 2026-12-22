import {
  CRISIS_PAGE_PATH,
  DEBT_COST_COURSE_URL,
  MONEY_STORY_COURSE_URL,
  OKAYINAIRE_NUMBER_URL,
  PULSE_SIGNUP_PATH,
} from "@/lib/social";

export const LIBRARY_SECTIONS = [
  { id: "free", label: "Start here" },
  { id: "tools", label: "Everyday Tools" },
  { id: "guides", label: "Guides" },
  { id: "programs", label: "Programs" },
  { id: "shop", label: "Shop" },
] as const;

export type LibrarySectionId = (typeof LIBRARY_SECTIONS)[number]["id"];

export type LibraryCardAction = {
  label: string;
  href: string | null;
  external?: boolean;
  download?: boolean;
};

export type LibraryCard = {
  id: string;
  kind: string;
  title: string;
  audience: string;
  price: string;
  actionLabel: string;
  href: string | null;
  external?: boolean;
  download?: boolean;
  secondaryAction?: LibraryCardAction;
};

export const FREE_TOOL_CARDS: readonly LibraryCard[] = [
  {
    id: "pulse",
    kind: "Weekly check-in",
    title: "Weekly Money Pulse",
    audience:
      "Money is alive. One short weekly check-in helps you notice where it's going before the month gets away from you.",
    price: "Personal, Business, or both",
    actionLabel: "Start my Weekly Money Pulse",
    href: PULSE_SIGNUP_PATH,
  },
  {
    id: "money-story",
    kind: "Email course",
    title: "Understanding Your Money Story",
    audience:
      "Before you change what you do with money, understand where your habits came from.",
    price: "Free · delivered by email",
    actionLabel: "Start the course",
    href: MONEY_STORY_COURSE_URL,
    external: true,
  },
  {
    id: "okayinaire-number",
    kind: "Worksheet + email course",
    title: "Find Your Okayinaire Number",
    audience:
      "You don't have to be rich to be okay. Find out what okay actually costs for your life.",
    price: "Free · worksheet + course",
    actionLabel: "Find your number",
    href: OKAYINAIRE_NUMBER_URL,
    external: true,
  },
  {
    id: "debt-cost",
    kind: "Worksheet + email course",
    title: "What Is Your Debt Really Costing You?",
    audience:
      "For when the payments get made but the debt still feels heavy. See the real cost in plain numbers.",
    price: "Free · 2-page worksheet",
    actionLabel: "Get the worksheet",
    href: null,
    download: true,
    secondaryAction: {
      label: "Start the course",
      href: DEBT_COST_COURSE_URL,
      external: true,
    },
  },
];

/**
 * Paid everyday tools. A card stays hidden until its checkout link is set.
 * Collection: https://9uqgh1-a9.myshopify.com/collections/everyday-tools
 */
export const EVERYDAY_TOOL_CARDS: readonly LibraryCard[] = [
  {
    id: "split-planner",
    kind: "Planner",
    title: "Long Money Split Planner",
    audience: "Make peace with yesterday, enjoy today, build something for tomorrow.",
    price: "$9 · Digital download",
    actionLabel: "Get the planner",
    href: null,
  },
  {
    id: "set-aside-planner",
    kind: "Planner",
    title: "Saw It Coming: The Set-Aside Planner",
    audience: "Make room for the expenses you know are coming.",
    price: "$9 · Digital download",
    actionLabel: "Get the planner",
    href: null,
  },
  {
    id: "windfall-planner",
    kind: "Planner",
    title: "Windfall & Tax Refund Planner",
    audience: "Before the money lands, decide what it's for.",
    price: "$9 · Digital download",
    actionLabel: "Get the planner",
    href: null,
  },
  {
    id: "broke-on-purpose",
    kind: "21-day email course",
    title: "Broke on Purpose",
    audience:
      "A chosen season, with an end date. Cut back on purpose, not out of panic.",
    price: "$37 · 21-day email course, worksheet included",
    actionLabel: "Start the course",
    href: null,
  },
];

export const VISIBLE_EVERYDAY_TOOL_CARDS = EVERYDAY_TOOL_CARDS.filter(
  (card) => Boolean(card.href),
);

export const VISIBLE_LIBRARY_SECTIONS = LIBRARY_SECTIONS.filter(
  (section) =>
    section.id !== "tools" || VISIBLE_EVERYDAY_TOOL_CARDS.length > 0,
);

export const CRISIS_CARD = {
  title: "Crisis resources",
  audience:
    "If you're facing a financial emergency right now, start here. Practical, judgment-free guidance for the moment you're in.",
  includes:
    "Stabilization Roadmap · Crisis Stabilization Guide · free email course",
  actionLabel: "Get the crisis resources",
  href: CRISIS_PAGE_PATH,
} as const;
