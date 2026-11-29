"use client";

const LANDING_PAGE_KEY = "cc_landing_page";
const INITIAL_REFERRER_KEY = "cc_initial_referrer";

export interface PageSourceMetadata {
  landingPage: string;
  sourcePage: string;
  referrer: string;
}

/**
 * Records the first page URL and external referrer for the current browser session.
 * Safe to call repeatedly; only writes once per session.
 */
export function recordLandingPage(): void {
  if (typeof window === "undefined") return;

  try {
    const currentPath = `${window.location.pathname}${window.location.search}`;
    if (!window.sessionStorage.getItem(LANDING_PAGE_KEY)) {
      window.sessionStorage.setItem(LANDING_PAGE_KEY, currentPath);
    }

    if (!window.sessionStorage.getItem(INITIAL_REFERRER_KEY) && document.referrer) {
      window.sessionStorage.setItem(INITIAL_REFERRER_KEY, document.referrer);
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
}

/**
 * Returns the session's initial landing page, the current submission page, and referrer.
 */
export function getPageSourceMetadata(): PageSourceMetadata {
  if (typeof window === "undefined") {
    return { landingPage: "", sourcePage: "", referrer: "" };
  }

  const currentPath = `${window.location.pathname}${window.location.search}`;

  try {
    const landingPage = window.sessionStorage.getItem(LANDING_PAGE_KEY) || currentPath;
    const referrer = window.sessionStorage.getItem(INITIAL_REFERRER_KEY) || document.referrer || "";

    return {
      landingPage,
      sourcePage: currentPath,
      referrer
    };
  } catch {
    return {
      landingPage: currentPath,
      sourcePage: currentPath,
      referrer: document.referrer || ""
    };
  }
}
