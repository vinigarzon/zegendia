/**
 * Google Analytics 4 for every visit (Marco's decision, December 9, 2026: Analytics loads
 * without asking, so the numbers show the real traffic).
 *
 * - The tag is placed by `components/root-document.tsx` on every page. There is no cookie notice.
 * - Google counts page views by itself, including navigation inside the site. Here we only
 *   report what it cannot see: a contact form sent and a video played. Names, emails and
 *   phone numbers are never sent.
 * - The privacy page (section 5) explains this and how to avoid it.
 */

export const GA_ID = "G-M71N86F42G";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Reports an event to Google when the tag is on the page; otherwise does nothing. */
export function gaEvent(name: string, params?: Record<string, string | number>): void {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params ?? {});
}
