import { Fragment } from "react";

import { SiteShell } from "@/components/site-shell";
import { getSiteContent } from "@/lib/content";
import { PRIVACY } from "@/content/privacy";
import type { Locale } from "@/lib/types";

/** Bold, code and links in the texts of content/privacy.ts. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**")) {
          return (
            <strong className="font-semibold text-white" key={index}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`")) {
          return (
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em] text-slate-100" key={index}>
              {part.slice(1, -1)}
            </code>
          );
        }
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          return (
            <a className="font-semibold text-white underline underline-offset-4" href={link[2]} key={index}>
              {link[1]}
            </a>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

export async function PrivacyPage({ locale }: { locale: Locale }) {
  const site = await getSiteContent(locale);
  const doc = PRIVACY[locale];

  return (
    <SiteShell locale={locale} site={site}>
      <div className="container-shell max-w-3xl pb-24 pt-14 sm:pt-20">
        <h1 className="headline-balance text-4xl font-bold tracking-tight text-white sm:text-6xl">{doc.title}</h1>
        <p className="mt-4 text-sm text-slate-500">{doc.updated}</p>
        {doc.sections.map((section) => (
          <section className="mt-12 scroll-mt-28" id={section.id} key={section.title}>
            <h2 className="font-display text-2xl font-bold text-white">{section.title}</h2>
            {section.blocks.map((block, index) =>
              "p" in block ? (
                <p className="mt-4 leading-relaxed text-slate-300" key={index}>
                  <Rich text={block.p} />
                </p>
              ) : (
                <ul className="mt-4 list-disc space-y-2.5 pl-5 leading-relaxed text-slate-300" key={index}>
                  {block.ul.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <Rich text={item} />
                    </li>
                  ))}
                </ul>
              )
            )}
          </section>
        ))}
      </div>
    </SiteShell>
  );
}
