"use client";

import { useEffect, useState } from "react";

import { CONSENT_EVENT, loadGa, readConsent, stopGa, writeConsent } from "@/lib/analytics";

const COPY = {
  es: {
    label: "Aviso de cookies",
    text: "Con tu permiso usamos cookies de Google Analytics para contar las visitas y saber qué páginas sirven. Nunca enviamos tu nombre ni tu correo. Si las rechazas, el sitio funciona igual. ",
    how: "Cómo usamos las cookies",
    href: "/privacy#cookies",
    accept: "Aceptar",
    reject: "Rechazar",
    settings: "Cookies"
  },
  en: {
    label: "Cookie notice",
    text: "With your permission we use Google Analytics cookies to count visits and learn which pages are useful. We never send your name or email. If you decline, the site works the same. ",
    how: "How we use cookies",
    href: "/en/privacy#cookies",
    accept: "Accept",
    reject: "Decline",
    settings: "Cookies"
  }
};

/**
 * Cookie notice for visit measurement (see lib/analytics.ts). It shows until the visitor
 * decides; nothing from Google is loaded before they accept.
 */
export function CookieConsent({ locale }: { locale: "es" | "en" }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const consent = readConsent();
      setOpen(consent === null);
      if (consent === "si") loadGa();
      else stopGa();
    };
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  if (!open) return null;
  const copy = COPY[locale];

  return (
    <div
      aria-label={copy.label}
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-xl rounded-[22px] border border-white/12 bg-[#0b1426] p-4 text-white shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:mx-0 sm:p-5"
      role="region"
    >
      <p className="text-sm leading-relaxed text-slate-300">
        {copy.text}
        {/* A plain link: a full load lets the language router do its work. */}
        <a className="font-semibold text-white underline underline-offset-4" href={copy.href}>
          {copy.how}
        </a>
      </p>
      <div className="mt-3.5 flex gap-2">
        <button
          className="h-11 flex-1 rounded-full bg-white px-4 text-sm font-bold text-[#0b1426] transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          onClick={() => writeConsent("si")}
          type="button"
        >
          {copy.accept}
        </button>
        <button
          className="h-11 flex-1 rounded-full border border-white/25 px-4 text-sm font-bold text-white transition-colors hover:border-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          onClick={() => writeConsent("no")}
          type="button"
        >
          {copy.reject}
        </button>
      </div>
    </div>
  );
}

/** "Cookies" in the footer: clears the choice and asks again. */
export function CookieSettingsLink({ locale, className }: { locale: "es" | "en"; className?: string }) {
  return (
    <button className={className} onClick={() => writeConsent(null)} type="button">
      {COPY[locale].settings}
    </button>
  );
}
