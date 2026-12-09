"use client";
/* eslint-disable @next/next/no-img-element */

import { Play } from "lucide-react";
import { useState } from "react";

import { gaEvent } from "@/lib/analytics";

/** A video that downloads nothing until the visitor presses play; before that, only its poster. */
export function VideoPoster({ src, poster, label }: { src: string; poster: string; label: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#07101f] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]">
      {playing ? (
        <video autoPlay className="h-full w-full" controls playsInline poster={poster} preload="auto" src={src} />
      ) : (
        <button aria-label={label} className="group absolute inset-0 block h-full w-full" onClick={() => {
            setPlaying(true);
            gaEvent("video_start", { video_title: src.split("/").pop() ?? src, video_provider: "zegendia.com" });
          }} type="button">
          <img alt="" className="absolute inset-0 h-full w-full object-cover" decoding="async" src={poster} />
          <span className="absolute inset-0 bg-[#040816]/0 transition-colors duration-200 group-hover:bg-[#040816]/20" />
          <span className="absolute bottom-5 left-5 inline-flex items-center gap-2.5 rounded-full bg-[#e44c44] py-3 pl-4 pr-6 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(228,76,68,0.35)] transition-transform duration-200 group-hover:scale-[1.04] sm:bottom-7 sm:left-7 sm:text-base">
            <Play className="h-4 w-4 fill-current" />
            {label}
          </span>
        </button>
      )}
    </div>
  );
}
