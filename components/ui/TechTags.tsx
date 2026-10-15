import { TechIcon } from "@/components/icons/TechIcon";
import { techName } from "@/data/tech";
import type { TechRef } from "@/lib/types";
import { cn } from "@/lib/utils";

type TechTagsProps = {
  items: TechRef[];
  className?: string;
  label?: string;
};

/** Compact technology tags with icons (Server Component). */
export function TechTags({ items, className, label = "Technologies" }: TechTagsProps) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-2 border border-wire bg-ink/40 px-2 py-1.5 font-mono text-[0.6875rem] leading-none text-fg/80 [font-stretch:87.5%]"
        >
          <TechIcon id={item} className="size-3.5 text-cyan" />
          {techName(item)}
        </li>
      ))}
    </ul>
  );
}
