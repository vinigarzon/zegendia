import Image from "next/image";
import type { Route } from "next";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";

import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { VideoPoster } from "@/components/motion/video-poster";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { SiteShell } from "@/components/site-shell";
import { LinkButton } from "@/components/ui/button";
import { getProductsContent, getSiteContent } from "@/lib/content";
import type { Locale } from "@/lib/types";
import { cn } from "@/lib/utils";

type ProductKey = "ohMyRewards" | "puntosPlus";
type Step = { t: string; d: string };
type Cta = { title: string; text: string; primary: { label: string; href: string }; secondary: { label: string; href: string } };

/** Copy for both product pages lives in src/content/products/{es,en}.json. */
type OhMyRewardsContent = {
  site: string;
  hero: { eyebrow: string; title: string; text: string };
  points: string[];
  whoFor: { title: string; text: string; items: string[] };
  how: { title: string; steps: Step[] };
  video: { title: string; text: string; play: string; src: string; poster: string };
  panel: { title: string; text: string; items: Step[] };
  coverage: { title: string; text: string; countries: string[] };
  cta: Cta;
};

type PuntosPlusContent = {
  site: string;
  pricing: string;
  hero: { eyebrow: string; title: string; text: string };
  highlights: string[];
  audiences: { title: string; text: string; items: string[] };
  how: { title: string; steps: Step[] };
  features: { title: string; items: Step[] };
  plans: { title: string; note: string; link: string; items: { name: string; price: string; items: string[] }[] };
  cta: Cta;
};

const THEME = {
  ohMyRewards: {
    accent: "warm" as const,
    text: "text-[#ff8f88]",
    dot: "bg-[#e44c44]",
    line: "bg-[#e44c44]",
    border: "border-[#e44c44]/30",
    button: "brandWarm" as const,
    logo: "/images/brand/oh-2.svg",
    logoClass: "w-[150px]"
  },
  puntosPlus: {
    accent: "green" as const,
    text: "text-[#9fd873]",
    dot: "bg-[#549c24]",
    line: "bg-[#549c24]",
    border: "border-[#549c24]/30",
    button: "brandGreen" as const,
    logo: "/images/brand/puntosplus-logo-white.png",
    logoClass: "w-[210px]"
  }
};

function Steps({ steps, tone }: { steps: Step[]; tone: (typeof THEME)[ProductKey] }) {
  return (
    <Reveal className="mt-12">
      <div className="relative">
        <div className="absolute left-0 right-0 top-5 hidden h-px bg-white/10 lg:block">
          <div className={cn("draw-line h-full w-full", tone.line)} />
        </div>
        <ol className={cn("relative grid gap-8", steps.length > 3 ? "lg:grid-cols-5 lg:gap-6" : "lg:grid-cols-3 lg:gap-10")}>
          {steps.map((step, index) => (
            <li className="relative" key={step.t}>
              <span
                className={cn(
                  "relative z-10 flex h-10 w-10 items-center justify-center rounded-full font-display text-base font-semibold text-white",
                  tone.dot
                )}
              >
                {index + 1}
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">{step.t}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{step.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}

function FeatureGrid({ items, tone }: { items: Step[]; tone: (typeof THEME)[ProductKey] }) {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <Reveal className="h-full" delay={(index % 3) * 90} from="scale" key={item.t}>
          <div className="glass-panel lift h-full p-6">
            <span className={cn("block h-1 w-8 rounded-full", tone.line)} />
            <h3 className="mt-5 font-display text-xl font-semibold text-white">{item.t}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-300">{item.d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export async function ProductDetailPage({ locale, productKey }: { locale: Locale; productKey: ProductKey }) {
  const [site, products] = await Promise.all([getSiteContent(locale), getProductsContent(locale)]);
  const tone = THEME[productKey];
  const localePrefix = locale === "en" ? "/en" : "";
  const backLabel = locale === "en" ? "Back to products" : "Volver a productos";
  const omr = productKey === "ohMyRewards" ? (products.ohMyRewards as unknown as OhMyRewardsContent) : null;
  const pp = productKey === "puntosPlus" ? (products.puntosPlus as unknown as PuntosPlusContent) : null;
  const content = (omr ?? pp)!;
  const sideList = omr ? omr.points : pp!.highlights;
  const sideTitle = omr
    ? locale === "en"
      ? "What Oh My Rewards does"
      : "Lo que hace Oh My Rewards"
    : locale === "en"
      ? "In short"
      : "En corto";

  return (
    <SiteShell locale={locale} site={site}>
      <section className="section-space overflow-hidden pb-14">
        <div className="container-shell">
          <Link
            className="rise-in inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
            href={`${localePrefix}/products` as Route}
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className={cn("rise-in relative h-10", tone.logoClass)}>
                <Image alt={content.hero.eyebrow} className="object-contain object-left" fill priority sizes="210px" src={tone.logo} />
              </div>
              <h1
                className="rise-in headline-balance mt-8 max-w-3xl font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl"
                style={{ ["--rise-delay" as string]: "80ms" }}
              >
                {content.hero.title}
              </h1>
              <p className="rise-in mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl" style={{ ["--rise-delay" as string]: "160ms" }}>
                {content.hero.text}
              </p>
              <div className="rise-in mt-8 flex flex-wrap gap-3" style={{ ["--rise-delay" as string]: "240ms" }}>
                <LinkButton href={content.cta.primary.href} size="lg" variant={tone.button}>
                  {content.cta.primary.label}
                </LinkButton>
                <LinkButton href={content.cta.secondary.href} size="lg" variant="secondary">
                  {content.cta.secondary.label}
                </LinkButton>
              </div>
            </div>

            <div className={cn("rise-in glass-panel glow-ring border p-7 sm:p-8", tone.border)} style={{ ["--rise-delay" as string]: "320ms" }}>
              <div className={cn("text-sm font-semibold", tone.text)}>{sideTitle}</div>
              <ul className="mt-5 space-y-4">
                {sideList.map((item) => (
                  <li className="flex gap-3 text-base leading-7 text-slate-200" key={item}>
                    <Check className={cn("mt-1 h-5 w-5 shrink-0", tone.text)} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {omr ? (
        <>
          <section className="section-space pt-10">
            <div className="container-shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
              <SectionHeading accent={tone.accent} description={omr.whoFor.text} title={omr.whoFor.title} />
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {omr.whoFor.items.map((item, index) => (
                  <li key={item}>
                    <Reveal className="flex items-center gap-5 py-5" delay={index * 80} from="right">
                      <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", tone.dot)} />
                      <span className="text-lg text-slate-100">{item}</span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="section-space bg-white/[0.02]">
            <div className="container-shell">
              <SectionHeading accent={tone.accent} title={omr.how.title} />
              <Steps steps={omr.how.steps} tone={tone} />
            </div>
          </section>

          <section className="section-space">
            <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <SectionHeading accent={tone.accent} description={omr.video.text} title={omr.video.title} />
              <Reveal from="scale">
                <VideoPoster label={omr.video.play} poster={omr.video.poster} src={omr.video.src} />
              </Reveal>
            </div>
          </section>

          <section className="section-space pt-10">
            <div className="container-shell">
              <SectionHeading accent={tone.accent} description={omr.panel.text} title={omr.panel.title} />
              <FeatureGrid items={omr.panel.items} tone={tone} />
            </div>
          </section>

          <section className="section-space bg-white/[0.02]">
            <div className="container-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <SectionHeading accent={tone.accent} description={omr.coverage.text} title={omr.coverage.title} />
                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {omr.coverage.countries.map((country, index) => (
                    <li key={country}>
                      <Reveal delay={(index % 6) * 50} from="scale">
                        <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-100">
                          <span className={cn("h-2 w-2 rounded-full", tone.dot)} />
                          {country}
                        </span>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
              <Reveal from="right">
                <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px]">
                  <Image
                    alt={locale === "en" ? "Latin America coverage map" : "Mapa de cobertura en Latinoamérica"}
                    className="object-contain"
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    src="/images/sections/latam-map-clean.png"
                  />
                </div>
              </Reveal>
            </div>
          </section>
        </>
      ) : null}

      {pp ? (
        <>
          <section className="section-space pt-10">
            <div className="container-shell">
              <SectionHeading accent={tone.accent} description={pp.audiences.text} title={pp.audiences.title} />
              <ul className="mt-8 flex flex-wrap gap-3">
                {pp.audiences.items.map((item, index) => (
                  <li key={item}>
                    <Reveal delay={index * 60} from="scale">
                      <span className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-base text-slate-100">
                        <span className={cn("h-2.5 w-2.5 rounded-full", tone.dot)} />
                        {item}
                      </span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="section-space bg-white/[0.02]">
            <div className="container-shell">
              <SectionHeading accent={tone.accent} title={pp.how.title} />
              <Steps steps={pp.how.steps} tone={tone} />
            </div>
          </section>

          <section className="section-space">
            <div className="container-shell">
              <SectionHeading accent={tone.accent} title={pp.features.title} />
              <FeatureGrid items={pp.features.items} tone={tone} />
            </div>
          </section>

          <section className="section-space bg-white/[0.02]">
            <div className="container-shell">
              <SectionHeading accent={tone.accent} title={pp.plans.title} />
              <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {pp.plans.items.map((plan, index) => (
                  <Reveal className="h-full" delay={index * 90} key={plan.name}>
                    <div className={cn("glass-panel lift flex h-full flex-col p-6", index === 0 && tone.border)}>
                      <div className="text-sm font-semibold text-slate-300">{plan.name}</div>
                      <div className="mt-3 font-display text-3xl font-semibold text-white">
                        {/^US\$\d/.test(plan.price) ? (
                          <>
                            <CountUp value={plan.price.split(" ")[0]} />
                            <span className="ml-2 text-base font-normal text-slate-400">{plan.price.split(" ").slice(1).join(" ")}</span>
                          </>
                        ) : (
                          plan.price
                        )}
                      </div>
                      <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-300">
                        {plan.items.map((item) => (
                          <li className="flex gap-2.5" key={item}>
                            <Check className={cn("mt-0.5 h-4 w-4 shrink-0", tone.text)} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a className={cn("text-sm font-semibold underline-offset-4 hover:underline", tone.text)} href={pp.pricing} rel="noreferrer" target="_blank">
                  {pp.plans.link}
                </a>
                <p className="text-sm text-slate-400">{pp.plans.note}</p>
              </div>
            </div>
          </section>
        </>
      ) : null}

      <CTASection
        primary={content.cta.primary}
        primaryVariant={tone.button}
        secondary={content.cta.secondary}
        text={content.cta.text}
        title={content.cta.title}
      />
    </SiteShell>
  );
}
