"use client";

import * as m from "motion/react-m";
import { Grips } from "@/components/blueprint/CropMarks";
import { useActiveSection } from "@/lib/hooks";
import { cn } from "@/lib/utils";

type TocItem = { id: string; label: string; view: string };

/** Sticky list of drawing views with the current view selected. */
export function ProjectToc({ items }: { items: TocItem[] }) {
  const [active, lock] = useActiveSection(
    items.map((item) => item.id),
    true,
  );

  return (
    <nav aria-label="On this page">
      <p className="eyebrow flex items-center justify-between text-muted">
        <span>Views</span>
        <span className="text-cyan">{items.length}</span>
      </p>
      <ol className="mt-3 border-t border-wire">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id} className="relative border-b border-wire">
              {isActive && (
                <m.span
                  layoutId="toc-selection"
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 420, damping: 38 }}
                  className="selection-box absolute inset-y-1 -inset-x-1 bg-cyan/[0.05]"
                >
                  <Grips />
                </m.span>
              )}
              <a
                href={`#${item.id}`}
                onClick={() => lock(item.id)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative flex min-h-11 items-center gap-3 px-1 text-sm transition-colors duration-300",
                  isActive ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn("w-4 font-mono text-[0.625rem]", isActive ? "text-cyan" : "text-muted")}
                >
                  {item.view}
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
