import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { DRAWING_SET } from "@/data/navigation";
import { site } from "@/data/site";

export const alt = `${site.fullName} — ${site.roles.slice(0, 2).join(" & ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Static font instances (SIL OFL) — ImageResponse can't use next/font's woff2 files.
const fontsDir = join(process.cwd(), "assets/fonts");
const martianBold = await readFile(join(fontsDir, "martian-mono-expanded-800.woff"));
const martianRegular = await readFile(join(fontsDir, "martian-mono-400.woff"));
const architects = await readFile(join(fontsDir, "architects-daughter.woff"));

const CYAN = "#22D3EE";
const WIRE = "rgba(34,211,238,0.35)";

/** Link-preview image, generated at build time as a blueprint sheet. */
export default async function OpenGraphImage() {
  const label = { fontFamily: "Martian", fontSize: 15, letterSpacing: 1.5, color: "#9CA3AF" } as const;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 22,
        backgroundColor: "#080A12",
        color: "#F5F7FF",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          border: `1px solid ${WIRE}`,
          padding: "34px 44px 30px",
          backgroundColor: "#101525",
          backgroundImage:
            "linear-gradient(to right, rgba(34,211,238,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.09) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        {/* Sheet label */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, ...label }}>
            <span style={{ border: `1px solid ${CYAN}`, color: CYAN, padding: "5px 10px" }}>
              SHEET 01
            </span>
            <span style={{ color: "#F5F7FF" }}>GENERAL ARRANGEMENT</span>
          </div>
          <span style={{ ...label, color: CYAN }}>{DRAWING_SET}</span>
        </div>

        {/* Name + detail */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontFamily: "Architects",
                fontSize: 50,
                color: "#A78BFA",
                transform: "rotate(-3deg)",
                marginLeft: 26,
              }}
            >
              Hi, I’m
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Martian",
                fontWeight: 800,
                fontSize: 128,
                lineHeight: 1,
                letterSpacing: -3,
                marginTop: 6,
              }}
            >
              {site.name.toUpperCase()}
              <span style={{ color: "#8B5CF6", marginLeft: -22 }}>.</span>
            </div>
            {/* Dimension line */}
            <div style={{ display: "flex", alignItems: "center", marginTop: 18, color: CYAN }}>
              <div style={{ width: 1, height: 16, backgroundColor: CYAN }} />
              <div style={{ flex: 1, height: 1, backgroundColor: WIRE }} />
              <span style={{ ...label, color: CYAN, fontSize: 14, padding: "0 12px" }}>
                {site.roles.slice(0, 2).join(" · ").toUpperCase()}
              </span>
              <div style={{ flex: 1, height: 1, backgroundColor: WIRE }} />
              <div style={{ width: 1, height: 16, backgroundColor: CYAN }} />
            </div>
          </div>

          {/* Detail A */}
          <svg width="250" height="250" viewBox="0 0 250 250" fill="none">
            <circle cx="125" cy="125" r="122" stroke="rgba(34,211,238,0.5)" />
            <circle cx="125" cy="125" r="96" stroke="rgba(34,211,238,0.85)" strokeWidth="1.5" />
            <path d="M125 0v250M0 125h250" stroke="rgba(34,211,238,0.35)" strokeDasharray="14 4 3 4" />
            <circle cx="125" cy="104" r="30" stroke="#67E8F9" strokeWidth="1.5" />
            <path d="M68 205c4-34 28-54 57-54s53 20 57 54" stroke="#67E8F9" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Title block */}
        <div style={{ display: "flex", border: `1px solid ${WIRE}`, backgroundColor: "#080A12" }}>
          {[
            ["DRAWN BY", site.name.toUpperCase()],
            ["SUBJECT", "PORTFOLIO"],
            ["SCALE", "1 : 1"],
            ["SHEET", "01 OF 07"],
          ].map(([key, value], index) => (
            <div
              key={key}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 6,
                padding: "12px 18px",
                borderLeft: index === 0 ? "none" : `1px solid ${WIRE}`,
              }}
            >
              <span style={{ ...label, fontSize: 12 }}>{key}</span>
              <span style={{ ...label, fontSize: 16, color: "#F5F7FF" }}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Martian", data: martianBold, weight: 800, style: "normal" },
        { name: "Martian", data: martianRegular, weight: 400, style: "normal" },
        { name: "Architects", data: architects, weight: 400, style: "normal" },
      ],
    },
  );
}
