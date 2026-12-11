import { notFound } from "next/navigation";
import { getContent, isLang, site } from "@/lib/content";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import Work from "@/components/Work";
import Services from "@/components/Services";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = getContent(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: lang === "fr" ? "Développeur mobile & full-stack" : "Mobile & full-stack developer",
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Tunis", addressCountry: "TN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "ESPRIT" },
    sameAs: [site.linkedin, site.github],
    knowsAbout: ["Flutter", "SwiftUI", "Jetpack Compose", "Next.js", "NestJS", "OpenAI"],
  };

  return (
    <SmoothScroll>
      <Cursor />
      <Nav lang={lang} c={c.nav} />
      <main>
        <Hero c={c.hero} />
        <Marquee items={c.marquee} />
        <Stats c={c.stats} />
        <Work c={c.work} />
        <Services c={c.services} />
        <Process c={c.process} />
        <About c={c.about} lang={lang} />
        <Contact c={c.contact} />
      </main>
      <Footer c={c.footer} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </SmoothScroll>
  );
}
