"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEventHandler, ReactNode } from "react";

type SectionLinkProps = {
  /** Section id on the home page. */
  id: string;
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  "aria-current"?: "true" | undefined;
  "aria-label"?: string;
};

/**
 * Links to a home-page section. On the home page it's a plain anchor (native
 * smooth scroll + focus moves with it); elsewhere it navigates to /#section.
 */
export function SectionLink({ id, children, ...rest }: SectionLinkProps) {
  const pathname = usePathname();

  if (pathname === "/") {
    return (
      <a href={`#${id}`} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={`/#${id}`} transitionTypes={["nav-back"]} {...rest}>
      {children}
    </Link>
  );
}
