import Image from "next/image";
import { Balloon } from "@/components/blueprint/Balloon";
import { Placeholder } from "@/components/ui/Placeholder";
import { cn } from "@/lib/utils";

type PortraitProps = {
  /** Resolved photo path, or null to show the drawn placeholder. */
  src: string | null;
  alt: string;
  caption: string;
  className?: string;
};

/** Protractor ticks every 5°, longer every 30°. */
const TICKS = Array.from({ length: 72 }, (_, index) => index * 5);

/**
 * The portrait as "Detail A": a circular detail view with a slowly turning
 * protractor ring, centre lines and construction arcs.
 */
export function Portrait({ src, alt, caption, className }: PortraitProps) {
  return (
    <figure className={cn("relative w-full", className)}>
      <div className="eyebrow mb-5 flex items-center justify-between gap-4 text-muted">
        <span className="flex items-center gap-2.5">
          <Balloon size="sm">A</Balloon>
          <span className="text-fg/85">Detail A</span>
        </span>
        <span>Scale 2 : 1</span>
      </div>

      <div className="relative aspect-square animate-fade-in [animation-delay:0.5s]">
        {/* Construction arcs reaching back across the sheet (decorative). */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[260%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
          fill="none"
        >
          <circle cx="200" cy="200" r="118" stroke="rgb(34 211 238 / 0.09)" strokeDasharray="2 6" />
          <circle cx="200" cy="200" r="176" stroke="rgb(34 211 238 / 0.06)" strokeDasharray="10 4 2 4" />
        </svg>

        {/* Centre lines */}
        <span aria-hidden="true" className="centerline-x absolute -inset-x-[8%] top-1/2 h-px" />
        <span aria-hidden="true" className="centerline-y absolute -inset-y-[8%] left-1/2 w-px" />

        {/* Protractor ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="absolute inset-0 size-full animate-spin-slow"
          fill="none"
        >
          <circle cx="200" cy="200" r="199" stroke="rgb(34 211 238 / 0.32)" />
          <circle cx="200" cy="200" r="176" stroke="rgb(34 211 238 / 0.18)" />
          {TICKS.map((angle) => {
            const major = angle % 30 === 0;
            return (
              <line
                key={angle}
                x1="200"
                y1="1"
                x2="200"
                y2={major ? 22 : angle % 10 === 0 ? 14 : 9}
                stroke={major ? "rgb(34 211 238 / 0.75)" : "rgb(34 211 238 / 0.35)"}
                transform={`rotate(${angle} 200 200)`}
              />
            );
          })}
          {[0, 90, 180, 270].map((angle) => (
            <text
              key={angle}
              x="200"
              y="38"
              textAnchor="middle"
              fill="rgb(103 232 249 / 0.8)"
              transform={`rotate(${angle} 200 200)`}
              style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.08em" }}
            >
              {`${angle}°`}
            </text>
          ))}
        </svg>

        {/* The detail itself */}
        <div className="absolute inset-[11.5%] overflow-hidden rounded-full border border-wire-strong bg-ink">
          {src ? (
            <Image
              src={src}
              alt={alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 24rem, (min-width: 640px) 22rem, 72vw"
              className="object-cover"
            />
          ) : (
            <PortraitPlaceholder />
          )}
        </div>
      </div>

      <figcaption className="eyebrow mt-6 flex items-center gap-4 text-muted">
        <span className="text-cyan">Fig. A</span>
        <span aria-hidden="true" className="dashed-x h-px flex-1" />
        <span className="text-fg/80">{caption}</span>
      </figcaption>

      {!src && (
        <p className="mt-4 flex justify-end">
          <Placeholder hint="Add a photo at public/images/profile.jpg">
            Add public/images/profile.jpg
          </Placeholder>
        </p>
      )}
    </figure>
  );
}

/** A wireframe bust drawn with construction lines, until a photo is added. */
function PortraitPlaceholder() {
  return (
    <div
      role="img"
      aria-label="Portrait placeholder — Shawon’s photo will appear here"
      className="hatch absolute inset-0 [--hatch-color:rgb(34_211_238/0.07)]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full"
        fill="none"
        strokeLinecap="round"
      >
        {/* head */}
        <circle cx="100" cy="80" r="31" stroke="rgb(103 232 249 / 0.7)" />
        <circle cx="100" cy="80" r="2" fill="rgb(103 232 249 / 0.7)" />
        {/* shoulders */}
        <path
          d="M34 200c3-40 30-66 66-66s63 26 66 66"
          stroke="rgb(103 232 249 / 0.7)"
        />
        <path d="M86 111v18M114 111v18" stroke="rgb(103 232 249 / 0.45)" />
        {/* construction */}
        <path d="M58 80h84" stroke="rgb(34 211 238 / 0.35)" strokeDasharray="6 3 1.5 3" />
        <path d="M69 46h62M69 114h62" stroke="rgb(34 211 238 / 0.25)" strokeDasharray="2 3" />
        {/* dimension: head diameter */}
        <path d="M150 49v62M147 49h6M147 111h6" stroke="rgb(34 211 238 / 0.55)" />
        <text
          x="157"
          y="83"
          fill="rgb(103 232 249 / 0.85)"
          style={{ fontFamily: "var(--font-mono)", fontSize: 7, letterSpacing: "0.06em" }}
        >
          Ø62
        </text>
        {/* redline note */}
        <text
          x="100"
          y="168"
          textAnchor="middle"
          fill="#a78bfa"
          style={{ fontFamily: "var(--font-hand)", fontSize: 13 }}
          transform="rotate(-4 100 168)"
        >
          photo goes here
        </text>
      </svg>
    </div>
  );
}
