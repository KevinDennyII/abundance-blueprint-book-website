/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WEB3FORMS_ACCESS_KEY?: string;
  /** Override CoachAccountable Discovery Call offering URL. */
  readonly VITE_DISCOVERY_CALL_URL?: string;
  /**
   * CoachAccountable "Start Here" collection script URL (Work With Me embed).
   * Legacy Infisical name — value is the script `src`, not an iframe.
   */
  readonly VITE_COACH_ACCOUNTABLE_START_HERE_IFRAME_SRC?: string;
  /** CoachAccountable branded client login page URL. */
  readonly VITE_COACH_ACCOUNTABLE_CLIENT_LOGIN_URL?: string;
  /** CoachAccountable login widget script URL (Client Login embed). */
  readonly VITE_COACH_ACCOUNTABLE_CLIENT_LOGIN_WIDGET_SRC?: string;
  /** Guide Walkthrough offering — `/walkthrough` redirect. */
  readonly VITE_GUIDE_WALKTHROUGH_URL?: string;
  /** Library Hours form on letter site — `/libraryhours` redirect. */
  readonly VITE_LIBRARY_HOURS_URL?: string;
  /** Letter site reader page — `/reader` redirect. */
  readonly VITE_LETTER_READER_URL?: string;
  /** Free courses page — `/free` temporary (302) redirect. */
  readonly VITE_FREE_REDIRECT_URL?: string;
  /** Weekly Money Pulse signup — `/pulse-signup` redirect. */
  readonly VITE_PULSE_SIGNUP_URL?: string;
  /** CoachAccountable Kickoff Call booking URL (Cash Flow Intensive). */
  readonly VITE_CASH_FLOW_INTENSIVE_KICKOFF_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  dataLayer: unknown[];
  gtag?: (...args: unknown[]) => void;
}
