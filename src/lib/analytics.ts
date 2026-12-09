/**
 * Visit measurement with Google Analytics 4, only with the visitor's permission.
 *
 * - The cookie notice asks once. Google's tag is loaded only if the visitor accepts; if they
 *   decline it is never loaded.
 * - The choice lives in the `zeg_consent` cookie (`si` / `no`, 180 days). "Cookies" in the
 *   footer clears it and asks again.
 * - Google counts page views by itself, including navigation inside the site. Here we only
 *   report what it cannot see: a contact form sent and a video played. Names, emails and
 *   phone numbers are never sent.
 * - Google's advertising permissions stay denied: today we only measure.
 */

export const GA_ID = "G-M71N86F42G";

const COOKIE = "zeg_consent";
const MAX_AGE = 180 * 24 * 60 * 60;
export const CONSENT_EVENT = "zeg-consent";

export type Consent = "si" | "no" | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function readConsent(): Consent {
  if (typeof document === "undefined") return null;
  const raw = document.cookie.split("; ").find((c) => c.startsWith(`${COOKIE}=`));
  const value = raw?.slice(COOKIE.length + 1);
  return value === "si" || value === "no" ? value : null;
}

export function writeConsent(value: Consent): void {
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${COOKIE}=${value ?? ""}; path=/; max-age=${value ? MAX_AGE : 0}; samesite=lax${secure}`;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

function setDisabled(off: boolean) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = off;
}

/** Loads Google's tag (once) when there is permission. */
export function loadGa(): void {
  if (typeof window === "undefined" || readConsent() !== "si") return;
  setDisabled(false);
  if (window.gtag) {
    window.gtag("consent", "update", { analytics_storage: "granted" });
    return;
  }
  window.dataLayer = window.dataLayer ?? [];
  // Google expects the `arguments` object, not an array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

/** When the visitor withdraws permission, Google stops receiving data during this visit. */
export function stopGa(): void {
  if (typeof window === "undefined" || !window.gtag) return;
  setDisabled(true);
  window.gtag("consent", "update", { analytics_storage: "denied" });
}

/** Reports an event to Google when the tag is loaded and there is permission; otherwise does nothing. */
export function gaEvent(name: string, params?: Record<string, string | number>): void {
  if (typeof window === "undefined" || !window.gtag || readConsent() !== "si") return;
  window.gtag("event", name, params ?? {});
}
