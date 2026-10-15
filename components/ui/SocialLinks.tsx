import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/icons/BrandIcon";
import { getSocialLinks } from "@/lib/content";
import { cn, pad, prettyUrl } from "@/lib/utils";

type SocialLinksProps = {
  /**
   * legend — numbered "connections" legend (hero)
   * icons  — square icon buttons (footer, menu)
   * list   — table rows with the profile URL (contact)
   */
  variant?: "legend" | "icons" | "list";
  className?: string;
};

const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;
const TODO = (label: string) => `${label} — add your profile URL in data/social-links.ts`;

export function SocialLinks({ variant = "legend", className }: SocialLinksProps) {
  const links = getSocialLinks();
  if (links.length === 0) return null;

  if (variant === "list") {
    return (
      <ul className={cn("border-t border-wire", className)}>
        {links.map((link, index) => (
          <li key={link.icon} className="border-b border-wire">
            {link.url ? (
              <a
                href={link.url}
                {...NEW_TAB}
                className="group grid min-h-16 grid-cols-[2.25rem_1.25rem_minmax(0,1fr)_auto] items-center gap-3 py-3 transition-colors hover:bg-cyan/[0.04] sm:grid-cols-[2.25rem_1.25rem_9rem_minmax(0,1fr)_auto]"
              >
                <span aria-hidden="true" className="eyebrow pl-1 text-muted">
                  {pad(index + 1)}
                </span>
                <BrandIcon
                  name={link.icon}
                  className="size-[1.1rem] text-muted transition-colors duration-300 group-hover:text-cyan"
                />
                <span className="font-medium text-fg">{link.label}</span>
                <span className="hidden truncate font-mono text-xs text-muted [font-stretch:87.5%] sm:block">
                  {prettyUrl(link.url)}
                </span>
                <span className="flex items-center pr-1">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted transition-[color,transform] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            ) : (
              <span
                title={TODO(link.label)}
                className="grid min-h-16 grid-cols-[2.25rem_1.25rem_minmax(0,1fr)_auto] items-center gap-3 py-3 sm:grid-cols-[2.25rem_1.25rem_9rem_minmax(0,1fr)]"
              >
                <span aria-hidden="true" className="eyebrow pl-1 text-muted/60">
                  {pad(index + 1)}
                </span>
                <BrandIcon name={link.icon} className="size-[1.1rem] text-muted/50" />
                <span className="font-medium text-fg/60">{link.label}</span>
                <span className="justify-self-end sm:justify-self-start">
                  <span className="inline-flex items-center border border-dashed border-violet-soft/45 px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-violet-soft [font-stretch:87.5%]">
                    URL pending
                  </span>
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
    );
  }

  if (variant === "icons") {
    return (
      <ul className={cn("flex flex-wrap items-center gap-2", className)}>
        {links.map((link) => (
          <li key={link.icon}>
            {link.url ? (
              <a
                href={link.url}
                {...NEW_TAB}
                aria-label={`${link.label} (opens in a new tab)`}
                className="group relative grid size-11 place-items-center border border-line-strong text-muted transition-[color,border-color,background-color] duration-300 hover:border-wire-strong hover:bg-cyan/[0.07] hover:text-cyan"
              >
                <BrandIcon name={link.icon} className="size-[1.05rem]" />
              </a>
            ) : (
              <span
                title={TODO(link.label)}
                className="grid size-11 place-items-center border border-dashed border-line-strong text-muted/45"
              >
                <BrandIcon name={link.icon} className="size-[1.05rem]" />
                <span className="sr-only">{link.label} profile link not added yet</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    );
  }

  // Legend: numbered connection points, like the key on a drawing.
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-5 gap-y-2", className)}>
      {links.map((link) => (
        <li key={link.icon}>
          {link.url ? (
            <a
              href={link.url}
              {...NEW_TAB}
              className="group inline-flex min-h-11 items-center gap-2.5 text-sm text-fg/85 transition-colors duration-300 hover:text-fg"
            >
              <span className="grid size-7 place-items-center border border-wire text-cyan transition-colors duration-300 group-hover:border-cyan group-hover:bg-cyan group-hover:text-ink">
                <BrandIcon name={link.icon} className="size-3.5" />
              </span>
              <span className="link-underline">{link.label}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <span
              title={TODO(link.label)}
              className="inline-flex min-h-11 items-center gap-2.5 text-sm text-muted/70"
            >
              <span className="grid size-7 place-items-center border border-dashed border-line-strong text-muted/55">
                <BrandIcon name={link.icon} className="size-3.5" />
              </span>
              <span className="border-b border-dashed border-muted/40 leading-tight">
                {link.label}
              </span>
              <span className="sr-only"> profile link not added yet</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
