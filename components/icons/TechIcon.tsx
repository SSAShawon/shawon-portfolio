import {
  Accessibility,
  Coffee,
  MonitorSmartphone,
  Network,
  Spline,
  SquareCode,
  type LucideIcon,
} from "lucide-react";
import { isTechKey, tech, type LucideIconName } from "@/data/tech";
import { cn } from "@/lib/utils";
import { BrandIcon } from "./BrandIcon";

const lucideIcons = {
  Accessibility,
  Coffee,
  MonitorSmartphone,
  Network,
  Spline,
  SquareCode,
} satisfies Record<LucideIconName, LucideIcon>;

type TechIconProps = {
  /** A key from data/tech.ts. Unknown values render nothing. */
  id: string;
  className?: string;
};

export function TechIcon({ id, className }: TechIconProps) {
  if (!isTechKey(id)) return null;
  const { icon } = tech[id];

  if ("brand" in icon) {
    return <BrandIcon name={icon.brand} className={className} />;
  }

  const Icon = lucideIcons[icon.lucide];
  return (
    <Icon
      aria-hidden="true"
      focusable="false"
      strokeWidth={1.6}
      className={cn("shrink-0", className)}
    />
  );
}
