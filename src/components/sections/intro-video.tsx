"use client";
/* eslint-disable @next/next/no-img-element */

import { Play } from "lucide-react";
import { useState } from "react";

import { gaEvent } from "@/lib/analytics";

/** Change the folder when the video changes, so browsers and the CDN fetch the new files. */
export const INTRO_VIDEO_BASE = "/videos/zegendia/v1";

const PHONE = "(max-width: 767px)";

/**
 * The intro video: upright on phones, wide on computers. Nothing is downloaded until the
 * visitor presses play; before that there is only the poster for their screen.
 */
export function IntroVideo({ locale, label }: { locale: "es" | "en"; label: string }) {
  const [src, setSrc] = useState<string | null>(null);
  const base = `${INTRO_VIDEO_BASE}/intro-${locale}`;

  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[420px] overflow-hidden rounded-[24px] border border-white/10 bg-[#07101f] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] md:aspect-video md:max-w-none">
      {src ? (
        <video autoPlay className="absolute inset-0 h-full w-full" controls playsInline preload="auto" src={src} />
      ) : (
        <button
          aria-label={label}
          className="group absolute inset-0 block h-full w-full"
          onClick={() => {
            setSrc(`${base}-${window.matchMedia(PHONE).matches ? "v" : "h"}.mp4`);
            // Google Analytics (only with permission): someone played the video.
            gaEvent("video_start", { video_title: "Zegendia intro", video_provider: "zegendia.com" });
          }}
          type="button"
        >
          <picture>
            <source media={PHONE} srcSet={`${base}-v.jpg`} />
            <img alt="" className="absolute inset-0 h-full w-full object-cover" decoding="async" src={`${base}-h.jpg`} />
          </picture>
          <span className="absolute inset-0 bg-[#040816]/0 transition-colors duration-200 group-hover:bg-[#040816]/20" />
          <span className="absolute bottom-6 left-1/2 inline-flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#e44c44] py-3.5 pl-5 pr-7 text-base font-semibold text-white shadow-[0_18px_40px_rgba(228,76,68,0.35)] transition-transform duration-200 group-hover:scale-[1.04] md:bottom-8 md:left-8 md:translate-x-0">
            <Play className="h-4 w-4 fill-current" />
            {label}
          </span>
        </button>
      )}
    </div>
  );
}
