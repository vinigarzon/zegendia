"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Milliseconds to wait once the element enters the viewport (use it to stagger siblings). */
  delay?: number;
  from?: "up" | "left" | "right" | "scale";
};

/**
 * Reveals its content the first time it scrolls into view.
 *
 * The server renders the content visible, so the page reads fine without JavaScript
 * and for search engines. On mount, only elements that are still below the fold are
 * hidden and then animated in. Each instance mounts with its own page, so client-side
 * navigation needs no extra wiring. Respects "reduce motion".
 */
export function Reveal({ children, className, delay = 0, from = "up" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    setState("hidden");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn("reveal", className)}
      data-from={from}
      data-reveal={state}
      ref={ref}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
