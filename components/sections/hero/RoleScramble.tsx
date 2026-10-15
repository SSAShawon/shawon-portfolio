"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type RoleScrambleProps = {
  roles: string[];
  className?: string;
  /** How many times to cycle through every role before settling. */
  cycles?: number;
  interval?: number;
};

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>#_+=";

/**
 * Cycles the designations with a decode effect, like a CAD command line.
 * Martian Mono is monospaced, so scrambling never shifts the layout. It runs
 * a limited number of cycles and stays static for reduced motion.
 */
export function RoleScramble({ roles, className, cycles = 2, interval = 3400 }: RoleScrambleProps) {
  const reduceMotion = useReducedMotion();
  const textRef = useRef<HTMLSpanElement>(null);
  const key = roles.join("|");

  useEffect(() => {
    const list = key.split("|");
    const node = textRef.current?.firstChild;
    if (reduceMotion || list.length < 2 || !(node instanceof Text)) return;

    let step = 0;
    let frame = 0;
    const total = list.length * cycles;

    const decodeTo = (target: string) => {
      const from = node.nodeValue ?? "";
      const length = Math.max(from.length, target.length);
      const start = performance.now();
      const duration = 650;

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const settled = Math.floor(progress * target.length);
        // Shrinks (or grows) smoothly towards the target length.
        const visible = Math.round(from.length + (target.length - from.length) * progress);
        let output = "";
        for (let i = 0; i < Math.max(visible, target.length) && i < length; i += 1) {
          const char = target[i];
          if (i < settled) output += char ?? "";
          else if (char === " ") output += " ";
          else output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        node.nodeValue = progress < 1 ? output : target;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const timer = window.setInterval(() => {
      step += 1;
      decodeTo(list[step % list.length] ?? "");
      if (step >= total) window.clearInterval(timer);
    }, interval);

    return () => {
      window.clearInterval(timer);
      cancelAnimationFrame(frame);
      node.nodeValue = list[0] ?? "";
    };
  }, [key, reduceMotion, cycles, interval]);

  return (
    <span className={cn("relative inline-flex min-w-0 items-baseline", className)}>
      <span className="sr-only">{roles.join(", ")}</span>
      <span ref={textRef} aria-hidden="true" className="whitespace-pre">
        {roles[0]}
      </span>
      <span
        aria-hidden="true"
        className="ml-1.5 inline-block h-[0.95em] w-[0.5em] translate-y-[0.14em] animate-blink bg-cyan"
      />
    </span>
  );
}
