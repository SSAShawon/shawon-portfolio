"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = 'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]), summary';
const TEXT_INPUT = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

/** Decorative CAD cursor. The native cursor and all pointer interactions remain untouched. */
export function PrecisionCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const capable = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let point = { x: 0, y: 0 };
    let hasPointer = false;
    let listening = false;
    let pulse: Animation | undefined;

    const hide = () => {
      hasPointer = false;
      delete root.dataset.active;
      delete root.dataset.mode;
    };

    const render = () => {
      frame = 0;
      if (!hasPointer) return;
      const target = document.elementFromPoint(point.x, point.y);
      // Never interfere visually with text editing or native dialog top layers.
      if (!target || target.closest(`${TEXT_INPUT}, dialog[open]`)) {
        delete root.dataset.active;
        return;
      }

      root.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
      root.dataset.active = "true";
      root.dataset.mode = target.closest('[data-cursor="open"]')
        ? "open"
        : target.closest(INTERACTIVE)
          ? "interactive"
          : "default";
      root.dataset.edge = point.x > window.innerWidth - 115 ? "right" : "left";
      root.dataset.vertical = point.y > window.innerHeight - 60 ? "bottom" : "top";
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        hide();
        return;
      }
      point = { x: event.clientX, y: event.clientY };
      hasPointer = true;
      schedule();
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        hide();
        return;
      }
      if (event.button !== 0 || root.dataset.active !== "true") return;
      pulse?.cancel();
      pulse = pulseRef.current?.animate(
        [{ opacity: 0.8, transform: "scale(0.65)" }, { opacity: 0, transform: "scale(1.65)" }],
        { duration: 420, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      );
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !event.relatedTarget) hide();
    };
    const onVisibility = () => {
      if (document.hidden) hide();
    };

    const updateListeners = () => {
      const enabled = capable.matches && !reduced.matches;
      if (enabled && !listening) {
        listening = true;
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerdown", onDown, { passive: true });
        document.addEventListener("pointerout", onLeave, { passive: true });
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("blur", hide);
        document.addEventListener("visibilitychange", onVisibility);
      } else if (!enabled && listening) {
        detach();
      }
    };
    const detach = () => {
      listening = false;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerout", onLeave);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(frame);
      frame = 0;
      pulse?.cancel();
      hide();
    };

    capable.addEventListener("change", updateListeners);
    reduced.addEventListener("change", updateListeners);
    updateListeners();
    return () => {
      capable.removeEventListener("change", updateListeners);
      reduced.removeEventListener("change", updateListeners);
      detach();
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="precision-cursor">
      <span ref={pulseRef} className="precision-cursor__pulse" />
      <span className="precision-cursor__reticle">
        <span className="precision-cursor__corner precision-cursor__corner--tl" />
        <span className="precision-cursor__corner precision-cursor__corner--tr" />
        <span className="precision-cursor__corner precision-cursor__corner--bl" />
        <span className="precision-cursor__corner precision-cursor__corner--br" />
        <span className="precision-cursor__axis precision-cursor__axis--x" />
        <span className="precision-cursor__axis precision-cursor__axis--y" />
      </span>
      <span className="precision-cursor__label">Open <span>↗</span></span>
    </div>
  );
}
