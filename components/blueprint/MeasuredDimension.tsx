"use client";

import { useEffect, useState, type RefObject } from "react";
import { Dimension } from "./Dimension";

type MeasuredDimensionProps = {
  /** Element whose rendered width is measured and printed on the line. */
  target: RefObject<HTMLElement | null>;
  className?: string;
  delay?: number;
};

/** A dimension line that reports the live width of another element. */
export function MeasuredDimension({ target, className, delay }: MeasuredDimensionProps) {
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    const element = target.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);

  const label = width === null ? "W —" : `W ${width.toLocaleString("en-US").replace(",", " ")} PX`;

  return <Dimension label={label} className={className} trigger="mount" delay={delay} />;
}
