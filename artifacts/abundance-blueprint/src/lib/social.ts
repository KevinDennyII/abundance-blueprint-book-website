export const INSTAGRAM_URL = "https://www.instagram.com/longmoneycpa/";
export const INSTAGRAM_HANDLE = "@longmoneycpa";

export const COMPANY_PHONE_DISPLAY = "443-961-5664";
export const COMPANY_PHONE_TEL = "tel:+14439615664";

export const LONG_MONEY_CIRCLE_FACEBOOK_URL =
  "https://www.facebook.com/share/g/1JMNzjXHi6/?mibextid=wwXIfr";

/** Display number for the weekly "Thoughts Beneath the Numbers" text. */
export const THOUGHTS_SMS_DISPLAY = "(833) 511-0871";

/**
 * Opens the device texting app with the join keyword already filled in.
 * `?&body=` is the cross-platform form that prefills on both iOS and Android.
 */
export const THOUGHTS_SMS_HREF = "sms:+18335110871?&body=THOUGHTS";

function viteOptionalUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

/**
 * CoachAccountable Discovery Call offering (all "Book a discovery call" CTAs).
 * Override with VITE_DISCOVERY_CALL_URL if the offering link changes.
 */
export const DISCOVERY_CALL_URL =
  viteOptionalUrl(import.meta.env.VITE_DISCOVERY_CALL_URL) ??
  "https://www.coachaccountable.com/offering/PO86ljO5WWYIdEe503YZjxGwK1SLDuX";

/**
 * CoachAccountable "Start Here" collection script (Work With Me embed).
 * Client snippet:
 * `<script src="https://www.coachaccountable.com/offering/SwYxIc8SsSSlpyKBLzuOwSf2o3Nj09g"></script>`
 * Infisical key VITE_COACH_ACCOUNTABLE_START_HERE_IFRAME_SRC can override (legacy name).
 */
export const COACH_ACCOUNTABLE_START_HERE_SCRIPT_SRC =
  viteOptionalUrl(import.meta.env.VITE_COACH_ACCOUNTABLE_START_HERE_IFRAME_SRC) ??
  "https://www.coachaccountable.com/offering/SwYxIc8SsSSlpyKBLzuOwSf2o3Nj09g";

/** @deprecated Use COACH_ACCOUNTABLE_START_HERE_SCRIPT_SRC */
export const COACH_ACCOUNTABLE_START_HERE_IFRAME_SRC =
  COACH_ACCOUNTABLE_START_HERE_SCRIPT_SRC;

/**
 * CoachAccountable branded client login page (direct link / fallback).
 * Override with VITE_COACH_ACCOUNTABLE_CLIENT_LOGIN_URL if the branding id changes.
 */
export const COACH_ACCOUNTABLE_CLIENT_LOGIN_URL =
  viteOptionalUrl(import.meta.env.VITE_COACH_ACCOUNTABLE_CLIENT_LOGIN_URL) ??
  "https://www.coachaccountable.com/login/bIEtzjyiZd2M4Bt5Gkxg";

/**
 * CoachAccountable login widget script (Client Login page embed).
 * Client snippet:
 * `<script src="https://www.coachaccountable.com/loginWidget/bIEtzjyiZd2M4Bt5Gkxg"></script>`
 * The script injects an iframe at `/loginWidget/w-{id}` and resizes via postMessage.
 * Override with VITE_COACH_ACCOUNTABLE_CLIENT_LOGIN_WIDGET_SRC if needed.
 */
export const COACH_ACCOUNTABLE_CLIENT_LOGIN_WIDGET_SCRIPT_SRC =
  viteOptionalUrl(
    import.meta.env.VITE_COACH_ACCOUNTABLE_CLIENT_LOGIN_WIDGET_SRC,
  ) ??
  "https://www.coachaccountable.com/loginWidget/bIEtzjyiZd2M4Bt5Gkxg";

/**
 * CoachAccountable workshop-hosting collection (Live "Host a workshop").
 * Client snippet:
 * `<script src="https://www.coachaccountable.com/offering/ShSSUxqzOpAFDVU2yteXOEH1dQ9sV7F"></script>`
 */
export const COACH_ACCOUNTABLE_HOST_WORKSHOP_SCRIPT_SRC =
  "https://www.coachaccountable.com/offering/ShSSUxqzOpAFDVU2yteXOEH1dQ9sV7F";

export const HOST_WORKSHOP_PATH = "/host";

/**
 * Guide Walkthrough offering — `/walkthrough` redirect target.
 * Override with VITE_GUIDE_WALKTHROUGH_URL if the offering link changes.
 */
export const GUIDE_WALKTHROUGH_URL =
  viteOptionalUrl(import.meta.env.VITE_GUIDE_WALKTHROUGH_URL) ??
  "https://www.coachaccountable.com/offering/PbLRXATJynz9VcHhCX50M4ok4juiOvc";

/**
 * Library Hours form on the letter site — `/libraryhours` redirect target.
 * Override with VITE_LIBRARY_HOURS_URL if the form URL changes.
 */
export const LIBRARY_HOURS_URL =
  viteOptionalUrl(import.meta.env.VITE_LIBRARY_HOURS_URL) ??
  "https://letter.longmoneyconcepts.com/libraryhours";

/**
 * Reader page on the letter site — `/reader` redirect target.
 * Override with VITE_LETTER_READER_URL if the path changes.
 */
export const LETTER_READER_URL =
  viteOptionalUrl(import.meta.env.VITE_LETTER_READER_URL) ??
  "https://letter.longmoneyconcepts.com/reader";

/**
 * Free courses page on the letter site — `/free` temporary (302) redirect.
 * QR codes use this path; override with VITE_FREE_REDIRECT_URL if the destination changes.
 */
export const FREE_REDIRECT_URL =
  viteOptionalUrl(import.meta.env.VITE_FREE_REDIRECT_URL) ??
  "https://letter.longmoneyconcepts.com/free";

/**
 * Weekly Money Pulse signup page on the letter site — `/pulse-signup` redirect.
 * The Pulse app itself stays at {@link WEEKLY_MONEY_PULSE_APP_PATH}.
 * Override with VITE_PULSE_SIGNUP_URL if the path changes.
 */
export const PULSE_SIGNUP_URL =
  viteOptionalUrl(import.meta.env.VITE_PULSE_SIGNUP_URL) ??
  "https://letter.longmoneyconcepts.com/pulse-signup";

/** Unlisted Cash Flow Intensive detail page (share after discovery; not linked from nav). */
export const CASH_FLOW_INTENSIVE_PATH = "/cash-flow-intensive";

/**
 * CoachAccountable Kickoff Call booking for the Cash Flow Intensive.
 * Set via VITE_CASH_FLOW_INTENSIVE_KICKOFF_URL — CTA stays disabled until set.
 */
export const CASH_FLOW_INTENSIVE_KICKOFF_URL = viteOptionalUrl(
  import.meta.env.VITE_CASH_FLOW_INTENSIVE_KICKOFF_URL,
);

/** On-site short link for the free email-course bundle. */
export const FREE_COURSES_PATH = "/free";

/** On-site short link for Weekly Money Pulse signup. The app stays at `/pulse`. */
export const PULSE_SIGNUP_PATH = "/pulse-signup";

/** Letter-site signup for Understanding Your Money Story. */
export const MONEY_STORY_COURSE_URL =
  "https://letter.longmoneyconcepts.com/moneystory";

/** Letter-site signup for Find Your Okayinaire Number. */
export const OKAYINAIRE_NUMBER_URL =
  "https://letter.longmoneyconcepts.com/okayinaire";

/** Letter-site signup for What Is Your Debt Really Costing You? */
export const DEBT_COST_COURSE_URL =
  "https://letter.longmoneyconcepts.com/debtcost";

/**
 * Direct download of the free two-page debt worksheet. No signup.
 * File lives in `public/library/` once the client PDF is in the repo.
 */
export const DEBT_WORKSHEET_URL =
  "/library/what-is-your-debt-really-costing-you.pdf";

/** Public merch storefront. */
export const MERCH_SHOP_URL = "https://longmoneyconcepts.printful.me/";

/** Hosted crisis PDFs — free, no signup. Library cards route to `/crisis`. */
export const CRISIS_PAGE_PATH = "/crisis";
export const CRISIS_STABILIZATION_ROADMAP_URL =
  "/crisis/crisis-stabilization-roadmap.pdf";
export const CRISIS_RESOURCE_GUIDE_URL = "/crisis/crisis-resource-guide.pdf";

/** Letter-site signup for the free Crisis Stabilization email course. */
export const CRISIS_STEADY_COURSE_URL =
  "https://letter.longmoneyconcepts.com/steady";

/**
 * On-site Letter index — mirrors published Kit creator posts
 * (letter.longmoneyconcepts.com) via API sync into Postgres.
 * Legacy `/articles`, `/blog`, and `/letters` permanently redirect here.
 */
export const LETTER_PAGE_PATH = "/letter";

/**
 * Newsletter signup home.
 * Banner on the Letter page links here.
 */
export const LONG_MONEY_LETTER_SIGNUP_URL = "https://longmoneyletter.com";

/**
 * Kit creator site for The Long Money Letter (source of truth for posts;
 * also hosts Library Hours). Public archive is mirrored on-site at
 * {@link LETTER_PAGE_PATH}.
 */
export const LETTER_SITE_URL = "https://letter.longmoneyconcepts.com";

/** Kit (ConvertKit) creator site (legacy Kit domain). */
export const KIT_SITE_URL = "https://long-money-concepts-llc.kit.com/";

/** Book launch / Chapter 1 landing page on Kit. */
export const KIT_BOOK_LAUNCH_URL =
  "https://long-money-concepts-llc.kit.com/e30afd8248";

/** Shopify collection for Abundance Blueprint ebook, paperback, and hardback. */
export const BOOK_SHOPIFY_COLLECTION_URL =
  "https://9uqgh1-a9.myshopify.com/collections/abundance-blueprint";

/** Long Money Concepts shop on Bookshop.org. */
export const BOOKSHOP_URL = "https://bookshop.org/shop/longmoneyconcepts";

/** Library purchase-request pages the client asked readers to use. */
export const LIBRARY_REQUEST_LINKS = [
  {
    name: "Enoch Pratt Free Library",
    detail: "Baltimore City · Suggest a Title",
    href: "https://www.prattlibrary.org/contact-us",
  },
  {
    name: "Baltimore County Public Library",
    detail: "Suggest a Purchase",
    href: "https://www.bcpl.info/books-and-more/suggest-purchase",
  },
  {
    name: "King William County Library System",
    detail: "How Do I? · Suggest a Purchase",
    href: "https://kwcls.org/how-do-i/",
  },
] as const;

/**
 * Weekly Money Pulse Kit signup forms (Business / Personal) — hosted form pages.
 * Soft gate: Library/Live link here; after signup, Kit automation should email
 * the unlisted app at https://www.longmoneyconcepts.com/pulse
 */
export const KIT_WEEKLY_PULSE_BUSINESS_FORM_URL = `${KIT_SITE_URL}c01e8fb0af`;
export const KIT_WEEKLY_PULSE_PERSONAL_FORM_URL = `${KIT_SITE_URL}b240865c92`;
/** Unlisted Weekly Money Pulse web app (not in nav; share after Kit signup). */
export const WEEKLY_MONEY_PULSE_APP_PATH = "/pulse";

/** Letter-site waitlist for the Financial Foundations Workshop. */
export const WORKSHOP_WAITLIST_URL =
  "https://letter.longmoneyconcepts.com/foundations-waitlist";

/** Kit tip jar for Seed Sowers gifts. */
export const SOW_A_SEED_URL = "https://longmoneyletter.com/products/sow-a-seed";

export const SEED_SOWERS_PATH = "/seedsowers";

/** Okayinaire / Long Money Letter list — Kit form ID (public, not a secret). */
export const KIT_OKAYINAIRE_FORM_ID = "10086596";

/** Okayinaire Kit form embed UID (reference / Tag Assistant). */
export const KIT_OKAYINAIRE_FORM_UID = "ae4843bb11";

/** Long Money Live waitlist — Kit form ID (public, not a secret). */
export const KIT_LIVE_FORM_ID = "10117125";

/** Long Money Live Kit form embed UID (reference / Tag Assistant). */
export const KIT_LIVE_FORM_UID = "aeeec1565c";

/** Kit tag applied to Long Money Live waitlist subscribers. */
export const KIT_LIVE_TAG = "long-money-live";

/** Hosting inquiry for Long Money Live. */
export const LIVE_HOSTING_EMAIL = "latoya@longmoneyconcepts.com";

/** Official Urban Dictionary entry for okayinaire. */
export const OKAYINAIRE_URBAN_DICTIONARY_URL =
  "https://www.urbandictionary.com/define.php?term=okayinaire&defid=18752636";
