import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";

import "@/app/globals.css";

const GA_MEASUREMENT_ID = "G-M71N86F42G";

const display = localFont({
  variable: "--font-display",
  src: [
    {
      path: "../fonts/space-grotesk-400.ttf",
      style: "normal",
      weight: "400"
    },
    {
      path: "../fonts/space-grotesk-700.ttf",
      style: "normal",
      weight: "700"
    }
  ]
});

const body = localFont({
  variable: "--font-body",
  src: [
    {
      path: "../fonts/manrope-400.ttf",
      style: "normal",
      weight: "400"
    },
    {
      path: "../fonts/manrope-700.ttf",
      style: "normal",
      weight: "700"
    }
  ]
});

/** Shared by the two root layouts: `app/(es)/layout.tsx` and `app/en/layout.tsx`. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://www.zegendia.com"),
  title: "Zegendia",
  description: "Loyalty and rewards systems for Latin America.",
  icons: {
    icon: [{ url: "/favicon-zegendia-mark-v2.png", type: "image/png" }],
    shortcut: ["/favicon-zegendia-mark-v2.png"],
    apple: [{ url: "/favicon-zegendia-mark-v2.png" }]
  }
};

/**
 * The <html> document. There are two root layouts (one per language) so that each page
 * declares its real language in `lang`; before, English pages were served as lang="es".
 */
export function RootDocument({
  children,
  lang
}: Readonly<{
  children: React.ReactNode;
  lang: "es" | "en";
}>) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </head>
      <body className={`${display.variable} ${body.variable} font-body`}>
        {children}
      </body>
    </html>
  );
}
