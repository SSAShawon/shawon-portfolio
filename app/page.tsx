import { PageTransition } from "@/components/motion/PageTransition";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/contact/Contact";
import { Education } from "@/components/sections/education/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/hero/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/skills/Skills";
import { site } from "@/data/site";
import { getConfiguredSocialUrls, getEmail } from "@/lib/content";

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <About />
      <Skills />
      <Education />
      <Experience />
      <Projects />
      <Contact />
      <PersonJsonLd />
    </PageTransition>
  );
}

/** Structured data for search engines — only includes configured details. */
function PersonJsonLd() {
  const email = getEmail();
  const sameAs = getConfiguredSocialUrls();
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    ...(site.name !== site.fullName ? { alternateName: site.name } : {}),
    jobTitle: site.roles[0],
    description: site.description,
    ...(site.url ? { url: site.url } : {}),
    ...(email ? { email: `mailto:${email}` } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
