"use client";

import { useEffect, useRef } from "react";

const format = (value: number) => String(Math.max(0, Math.round(value))).padStart(5, "0");

/** Live page coordinates of the mouse, shown in the frame's status bar. */
export function CursorReadout() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    let client = { x: 0, y: 0 };

    const render = () => {
      frame = 0;
      if (ref.current) {
        ref.current.textContent = `X ${format(client.x + window.scrollX)}   Y ${format(client.y + window.scrollY)}`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      client = { x: event.clientX, y: event.clientY };
      schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={ref} className="shrink-0 whitespace-pre tabular-nums text-fg/75">
      X 00000   Y 00000
    </span>
  );
}
