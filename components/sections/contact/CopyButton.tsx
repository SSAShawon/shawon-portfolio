"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type CopyButtonProps = {
  value: string;
  /** What is being copied, for the accessible label: "email address". */
  label: string;
  className?: string;
};

export function CopyButton({ value, label, className }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "group inline-flex h-9 items-center gap-2 border border-line-strong px-3 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-fg transition-colors duration-300 [font-stretch:87.5%] hover:border-wire-strong hover:bg-cyan/[0.06]",
        className,
      )}
    >
      {state === "copied" ? (
        <Check aria-hidden="true" className="size-3.5 text-cyan" strokeWidth={2} />
      ) : (
        <Copy
          aria-hidden="true"
          className="size-3.5 text-muted group-hover:text-fg"
          strokeWidth={1.75}
        />
      )}
      <span>{state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy"}</span>
      <span className="sr-only"> {label}</span>
      <span className="sr-only" role="status">
        {state === "copied" ? `${label} copied to clipboard` : ""}
      </span>
    </button>
  );
}
