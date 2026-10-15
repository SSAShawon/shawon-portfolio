"use client";

import { useRef } from "react";
import { MeasuredDimension } from "@/components/blueprint/MeasuredDimension";

/**
 * "Hi, I'm Shawon." — a violet redline note pointing at the name, which is
 * plotted as a thin cyan outline and then inked to full weight (CSS only, so
 * it plays before hydration). A dimension line measures the name live.
 */
export function HeroHeading({ name }: { name: string }) {
  const nameRef = useRef<HTMLSpanElement>(null);

  return (
    <h1 id="home-title" className="relative">
      <span className="redline relative ml-[0.6em] inline-flex animate-fade-in items-end gap-1 text-[clamp(1.55rem,3vw,2.5rem)] leading-none [animation-delay:1.3s] [transform:rotate(-3deg)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 48 34"
          className="-mb-[0.45em] h-[0.95em] w-[1.35em] shrink-0 overflow-visible"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            pathLength={1}
            className="path-draw animate-draw [animation-delay:1.45s] [animation-duration:0.7s]"
            d="M46 6C30 2 12 8 6 30"
          />
          <path
            pathLength={1}
            className="path-draw animate-draw [animation-delay:2s] [animation-duration:0.3s]"
            d="M1 21 6 30l8-6"
          />
        </svg>
        Hi, I’m
      </span>{" "}
      <span className="mt-2 inline-flex max-w-full flex-col sm:mt-3">
        <span
          ref={nameRef}
          className="ink-name hero-name block animate-ink whitespace-nowrap font-mono uppercase text-fg [animation-delay:0.15s]"
        >
          {name}
          <span className="-ml-[0.18em] text-violet">.</span>
        </span>
        <MeasuredDimension target={nameRef} className="mt-3 sm:mt-4" delay={1.2} />
      </span>
    </h1>
  );
}
