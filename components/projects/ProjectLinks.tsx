import { Globe } from "lucide-react";
import { BrandIcon } from "@/components/icons/BrandIcon";
import { ButtonArrow, ButtonLink } from "@/components/ui/Button";
import type { Project } from "@/lib/types";
import { cn, isHttpUrl } from "@/lib/utils";

type ProjectLinksProps = {
  links: Project["links"];
  title: string;
  className?: string;
};

/**
 * Live + repository links ("external references"). Missing links render as a
 * clearly disabled, non-interactive state — never as a dead button or a
 * guessed URL.
 */
export function ProjectLinks({ links, title, className }: ProjectLinksProps) {
  const hasServer = links.serverRepo !== undefined;
  const items = [
    {
      key: "live",
      label: "Live project",
      href: links.live,
      icon: <Globe aria-hidden="true" strokeWidth={1.75} className="size-4" />,
      primary: true,
    },
    {
      key: "repo",
      label: hasServer ? "Client repository" : "GitHub repository",
      href: links.repo,
      icon: <BrandIcon name="github" className="size-4" />,
      primary: false,
    },
    ...(hasServer
      ? [
          {
            key: "server",
            label: "Server repository",
            href: links.serverRepo ?? null,
            icon: <BrandIcon name="github" className="size-4" />,
            primary: false,
          },
        ]
      : []),
  ];

  return (
    <div className={className}>
      <p className="eyebrow text-muted">External references</p>
      <ul className={cn("mt-3 flex flex-wrap gap-3")} aria-label={`${title} links`}>
        {items.map((item) => (
          <li key={item.key}>
            {isHttpUrl(item.href) ? (
              <ButtonLink
                href={item.href}
                external
                variant={item.primary ? "primary" : "secondary"}
                aria-label={`${item.label} — ${title}`}
              >
                {item.icon}
                {item.label}
                <ButtonArrow direction="up-right" />
              </ButtonLink>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex h-11 cursor-not-allowed select-none items-center gap-2.5 border border-dashed border-line-strong px-4 font-mono text-xs uppercase tracking-[0.06em] text-muted/80 [font-stretch:87.5%]"
              >
                {item.icon}
                {item.label}
                <span className="border border-line-strong px-1.5 py-0.5 text-[0.5625rem] tracking-[0.12em]">
                  Not available
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
