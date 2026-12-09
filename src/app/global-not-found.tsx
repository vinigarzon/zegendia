import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { RequestedPath } from "@/components/not-found/requested-path";
import { RootDocument, rootMetadata } from "@/components/root-document";

export const metadata: Metadata = {
  ...rootMetadata,
  title: "Página no encontrada | Page not found | Zegendia",
  robots: { follow: true, index: false }
};

/**
 * Netlify serves this one file for every missing address, in either language, so both
 * versions are in the page and this script (it runs before anything is painted) shows one:
 * English under /en, otherwise the language the visitor chose, otherwise the browser's.
 */
const PICK_LANGUAGE = `(function(){try{var d=document.documentElement,m=document.cookie.match(/(?:^|; )zegendia_locale=(en|es)/),l=/^\\/en(\\/|$)/.test(location.pathname)?"en":m?m[1]:/^(es|pt)/i.test(navigator.language||"es")?"es":"en";d.lang=l;d.setAttribute("data-lang",l);}catch(e){}})();`;

type Copy = {
  home: string;
  code: string;
  title: string;
  lead: string;
  primary: string;
  contact: string;
  contactHref: string;
  trackTitle: string;
  steps: [string, string, string];
  searched: string;
  missing: string;
  listTitle: string;
  links: { label: string; detail: string; href: string }[];
};

const COPY: Record<"es" | "en", Copy> = {
  es: {
    home: "/",
    code: "Error 404",
    title: "Esta página no llegó a su destino.",
    lead: "El enlace está roto o la página cambió de lugar. Desde aquí puedes seguir.",
    primary: "Ir al inicio",
    contact: "Contactar al equipo",
    contactHref: "/contact",
    trackTitle: "Seguimiento del enlace",
    steps: ["Enlace recibido", "Buscado en zegendia.com", "Página no encontrada"],
    searched: "Entre todas las páginas publicadas",
    missing: "No hay nada en esta dirección.",
    listTitle: "Lo que sí está en su lugar",
    links: [
      { label: "Productos", detail: "Zegendia Core, PuntosPlus y Oh My Rewards", href: "/products" },
      { label: "PuntosPlus", detail: "Un programa de lealtad listo en 30 minutos", href: "/products/puntosplus" },
      { label: "Oh My Rewards", detail: "Entrega de premios en 17 países", href: "/products/oh-my-rewards" },
      { label: "Casos de éxito", detail: "Programas que ya operan en la región", href: "/case-studies" }
    ]
  },
  en: {
    home: "/en",
    code: "Error 404",
    title: "This page never reached its destination.",
    lead: "The link is broken or the page has moved. You can pick up from here.",
    primary: "Go to the homepage",
    contact: "Contact the team",
    contactHref: "/en/contact",
    trackTitle: "Link tracking",
    steps: ["Link received", "Looked up on zegendia.com", "Page not found"],
    searched: "Across every published page",
    missing: "Nothing lives at this address.",
    listTitle: "What is where it should be",
    links: [
      { label: "Products", detail: "Zegendia Core, PuntosPlus and Oh My Rewards", href: "/en/products" },
      { label: "PuntosPlus", detail: "A loyalty program ready in 30 minutes", href: "/en/products/puntosplus" },
      { label: "Oh My Rewards", detail: "Reward delivery in 17 countries", href: "/en/products/oh-my-rewards" },
      { label: "Case studies", detail: "Programs already running in the region", href: "/en/case-studies" }
    ]
  }
};

const STOP_COLORS = ["#78d5d7", "#9fd873", "#e44c44"];

function Version({ lang }: { lang: "es" | "en" }) {
  const c = COPY[lang];

  return (
    <div className="nf-version" data-l={lang} lang={lang}>
      <header className="container-shell flex h-20 items-center">
        {/* Plain links on purpose: a full load lets the language router do its work. */}
        <a aria-label="Zegendia" className="relative block h-11 w-[146px]" href={c.home}>
          <Image alt="Zegendia" className="object-contain object-left" fill priority src="/images/brand/zegendia-logo.png" />
        </a>
      </header>

      <main className="container-shell pb-20 pt-8 sm:pt-14 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="rise-in text-sm font-semibold text-[#ff8f88]">{c.code}</p>
            <h1
              className="rise-in headline-balance mt-4 text-[2.5rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl"
              style={{ "--rise-delay": "80ms" } as React.CSSProperties}
            >
              {c.title}
            </h1>
            <p
              className="rise-in mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
              style={{ "--rise-delay": "160ms" } as React.CSSProperties}
            >
              {c.lead}
            </p>
            <div
              className="rise-in mt-9 flex flex-wrap gap-3"
              style={{ "--rise-delay": "240ms" } as React.CSSProperties}
            >
              <a
                className="inline-flex items-center justify-center rounded-full bg-[#e44c44] px-6 py-3.5 text-base font-semibold text-white shadow-[0_18px_40px_rgba(228,76,68,0.28)] transition-colors hover:bg-[#ec5f57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                href={c.home}
              >
                {c.primary}
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                href={c.contactHref}
              >
                {c.contact}
              </a>
            </div>
          </div>

          {/* The link, tracked like one of our deliveries: two stops reached, the last one missing. */}
          <div className="glass-panel glow-ring p-6 sm:p-8">
            <h2 className="text-sm font-semibold text-slate-400">{c.trackTitle}</h2>
            <ol className="nf-track mt-6">
              {c.steps.map((step, index) => (
                <li
                  className="nf-stop"
                  data-missing={index === 2 ? "" : undefined}
                  key={step}
                  style={{ "--i": index, "--stop": STOP_COLORS[index] } as React.CSSProperties}
                >
                  <span aria-hidden className="nf-dot" />
                  <div>
                    <p className="font-display text-lg font-bold text-white">{step}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      {index === 0 ? <RequestedPath /> : index === 1 ? c.searched : c.missing}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <section className="mt-16 lg:mt-24">
          <h2 className="text-sm font-semibold text-slate-400">{c.listTitle}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.links.map((link) => (
              <li key={link.href}>
                <a
                  className="glass-panel lift group flex h-full items-start justify-between gap-4 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  href={link.href}
                >
                  <span>
                    <span className="font-display block text-lg font-bold text-white">{link.label}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-400">{link.detail}</span>
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="mt-1 h-5 w-5 shrink-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-white"
                  />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default function GlobalNotFound() {
  return (
    <RootDocument lang="es">
      <script dangerouslySetInnerHTML={{ __html: PICK_LANGUAGE }} />
      <div className="min-h-screen">
        <Version lang="es" />
        <Version lang="en" />
      </div>
    </RootDocument>
  );
}
