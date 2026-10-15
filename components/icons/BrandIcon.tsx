import { cn } from "@/lib/utils";
import { brandPaths, type BrandIconName } from "./brand-paths";

type BrandIconProps = {
  name: BrandIconName;
  className?: string;
};

/** Renders a brand glyph as static SVG (Server Component only). */
export function BrandIcon({ name, className }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <path d={brandPaths[name]} />
    </svg>
  );
}
