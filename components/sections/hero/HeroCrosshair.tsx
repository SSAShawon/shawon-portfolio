"use client";

import { useEffect, useRef } from "react";

/**
 * CAD crosshair guide lines that follow the mouse across the hero.
 * Mouse-only, skipped for reduced motion, never blocks
 * clicks, and the native cursor stays visible.
 */
export function HeroCrosshair() {
  const rootRef = useRef<HTMLDivElement>(null);
  const xLineRef = useRef<HTMLSpanElement>(null);
  const yLineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const section = root?.parentElement;
    if (!root || !section) return;

    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let point = { x: 0, y: 0 };

    const render = () => {
      frame = 0;
      const { x, y } = point;
      if (xLineRef.current) xLineRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
      if (yLineRef.current) yLineRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !fine.matches || reduce.matches) return;
      const rect = section.getBoundingClientRect();
      point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      root.dataset.active = "true";
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onLeave = () => {
      delete root.dataset.active;
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden opacity-0 transition-opacity duration-500 data-active:opacity-100 pointer-fine:block"
    >
      <span ref={xLineRef} className="absolute inset-x-0 top-0 h-px bg-cyan/20" />
      <span ref={yLineRef} className="absolute inset-y-0 left-0 w-px bg-cyan/20" />
    </div>
  );
}
