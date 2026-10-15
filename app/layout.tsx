import type { Metadata, Viewport } from "next";
import { Architects_Daughter, IBM_Plex_Sans, Martian_Mono } from "next/font/google";
import { DrawingFrame } from "@/components/layout/DrawingFrame";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { site } from "@/data/site";
import { resolvePublicFile } from "@/lib/public-files";
import "./globals.css";

// Display + labels: monospaced, with width and weight axes.
const martianMono = Martian_Mono({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-martian",
  display: "swap",
});

// Body copy.
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex",
  display: "swap",
});

// Handwritten "redline" annotations.
const architectsDaughter = Architects_Daughter({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-architects",
  display: "swap",
});

// Every page is static content: fail the build if anything becomes dynamic.
export const ensureStatic = "navigation";

const title = `${site.fullName} — ${site.roles.slice(0, 2).join(" & ")}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url ?? "http://localhost:3000"),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: `${site.name} — Portfolio`,
  authors: [{ name: site.fullName }],
  creator: site.fullName,
  openGraph: {
    type: "website",
    title,
    description: site.description,
    siteName: `${site.name} — Portfolio`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#080a12",
  colorScheme: "dark",
};

// Without JavaScript the reveal animations can't run — show everything.
const noScriptStyles =
  "<style>[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}[data-scan]{display:none!important}</style>";

export default function RootLayout({ children }: LayoutProps<"/">) {
  const resume = {
    href: resolvePublicFile(site.resume.href),
    downloadName: site.resume.downloadName,
    openInNewTab: site.resume.openInNewTab,
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${martianMono.variable} ${plexSans.variable} ${architectsDaughter.variable}`}
    >
      <body>
        <noscript dangerouslySetInnerHTML={{ __html: noScriptStyles }} />
        <div id="top" />
        <a
          href="#main-content"
          className="sr-only bg-cyan px-5 py-3 font-mono text-sm font-medium uppercase text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>

        <MotionProvider>
          <DrawingFrame />
          <Navbar resume={resume} menuFooter={<SocialLinks variant="icons" />} />
          <main id="main-content" tabIndex={-1} className="overflow-x-clip">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
