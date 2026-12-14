"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = 'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]), summary';
const TEXT_INPUT = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

/** A decorative glow that follows a mouse without replacing the native cursor. */
export function GlowCursor() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const capable = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let point = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    let hasPointer = false;
    let positioned = false;
    let listening = false;

    const hide = () => {
      hasPointer = false;
      positioned = false;
      delete root.dataset.active;
      delete root.dataset.interactive;
    };

    const render = () => {
      frame = 0;
      if (!hasPointer) return;
      const target = document.elementFromPoint(point.x, point.y);
      // Text editing and native dialog top layers should retain their normal pointer.
      if (!target || target.closest(`${TEXT_INPUT}, dialog[open]`)) {
        positioned = false;
        delete root.dataset.active;
        return;
      }

      if (!positioned) {
        current = { ...point };
        positioned = true;
      } else {
        current.x += (point.x - current.x) * 0.3;
        current.y += (point.y - current.y) * 0.3;
      }
      root.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      root.dataset.active = "true";
      root.dataset.interactive = target.closest(INTERACTIVE) ? "true" : "false";

      if (Math.abs(point.x - current.x) > 0.15 || Math.abs(point.y - current.y) > 0.15) {
        frame = requestAnimationFrame(render);
      }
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
      if (event.pointerType !== "mouse") hide();
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !event.relatedTarget) hide();
    };
    const onVisibility = () => {
      if (document.hidden) hide();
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
      hide();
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
    <div ref={rootRef} aria-hidden="true" className="glow-cursor">
      <span className="glow-cursor__light" />
    </div>
  );
}
