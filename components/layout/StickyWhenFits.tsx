"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Room kept clear at the bottom: the drawing frame's status bar plus a little air. */
const BOTTOM_ALLOWANCE = 32;

type StickyWhenFitsProps = {
  children: ReactNode;
  /** Sticky + top classes, e.g. "lg:sticky lg:top-24" (keep the `top` class here). */
  className?: string;
};

/**
 * Sticky only while it fits on screen. A sticky column taller than the
 * viewport hides its lower part until the section ends, so on short screens it
 * scrolls with the page instead. Server-rendered as sticky; without JavaScript
 * it simply stays sticky.
 */
export function StickyWhenFits({ children, className }: StickyWhenFitsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const check = () => {
      // The `top` class stays applied either way, so this value is stable.
      const top = parseFloat(getComputedStyle(element).top) || 0;
      setFits(element.offsetHeight + top <= window.innerHeight - BOTTOM_ALLOWANCE);
    };

    check();
    const observer = new ResizeObserver(check);
    observer.observe(element);
    window.addEventListener("resize", check);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-fits={fits ? undefined : "false"}
      // The attribute selector outranks the sticky class whatever the CSS order.
      className={cn(className, "data-[fits=false]:static")}
    >
      {children}
    </div>
  );
}
