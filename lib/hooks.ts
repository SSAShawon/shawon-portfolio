"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Tracks which section is being read. A section becomes active once its top
 * crosses a "reading line" 38% down the viewport; at the very bottom of the
 * page the last section wins (so short final sections still activate).
 *
 * `lock(id)` pins the indicator to a clicked target while the smooth scroll
 * runs, so it doesn't flicker through every section in between.
 */
export function useActiveSection(ids: readonly string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);
  const lockedUntil = useRef(0);
  const key = ids.join("|");

  useEffect(() => {
    if (!enabled) return;
    const sectionIds = key.split("|");
    let frame = 0;

    const measure = () => {
      frame = 0;
      if (performance.now() < lockedUntil.current) return;

      const line = window.innerHeight * 0.38;
      let current = sectionIds[0] ?? null;
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top - line <= 0) current = id;
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = sectionIds[sectionIds.length - 1] ?? current;

      setActive((previous) => (previous === current ? previous : current));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    const release = () => {
      lockedUntil.current = 0;
      schedule();
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("scrollend", release);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scrollend", release);
      cancelAnimationFrame(frame);
    };
  }, [enabled, key]);

  const lock = useCallback((id: string) => {
    lockedUntil.current = performance.now() + 1200;
    setActive(id);
  }, []);

  return [active, lock] as const;
}
