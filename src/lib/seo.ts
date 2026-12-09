import type { Metadata } from "next";

import type { Locale } from "@/lib/types";
import { absoluteUrl } from "@/lib/utils";

/** Pages that exist at the same path in both languages (Spanish at /x, English at /en/x). */
const PAIRED_PATHS = new Set(["/", "/about", "/blog", "/case-studies", "/contact", "/privacy", "/products", "/products/oh-my-rewards", "/products/puntosplus"]);

/** hreflang alternates for a path, or undefined when the page has no twin in the other language. */
export function languageAlternates(path: string) {
  const spanish = path === "/en" ? "/" : path.replace(/^\/en(?=\/)/, "");
  // Case studies share their slug across languages; blog posts do not.
  if (!PAIRED_PATHS.has(spanish) && !spanish.startsWith("/case-studies/")) return undefined;
  const english = spanish === "/" ? "/en" : `/en${spanish}`;
  return { es: absoluteUrl(spanish), en: absoluteUrl(english), "x-default": absoluteUrl(spanish) };
}

export function buildMetadata({
  locale,
  title,
  description,
  path,
  image
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = absoluteUrl(path);
  // A raster image: Facebook, LinkedIn and WhatsApp do not render SVG previews.
  const imageUrl = absoluteUrl(image ?? `/images/og/zegendia-${locale}-v1.jpg`);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path)
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Zegendia",
      locale: locale === "es" ? "es_LA" : "en_US",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl]
    }
  };
}
