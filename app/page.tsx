import type { Metadata } from "next";
import {
  Automation,
  BlogPreview,
  Capabilities,
  ContactCTA,
  Differentials,
  FAQ,
  Founder,
  Hero,
  Process,
  Projects,
  Services,
  SitesShowcase,
} from "../components/HomeSections";
import { HomePortfolioBridge } from "../components/HomePortfolioBridge";
import { HomeExperience } from "../components/HomeExperience";
import { HomeMotion } from "../components/HomeMotion";
import { SiteOpening } from "../components/SiteOpening";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { siteConfig } from "../data/site";

export const metadata: Metadata = {
  title: "Felipe Lima Digital | Desenvolvimento Web & Soluções com IA",
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.shortName,
    founder: { "@type": "Person", name: siteConfig.name },
    description: siteConfig.description,
    areaServed: "Brasil",
    knowsAbout: ["Desenvolvimento web", "Sistemas personalizados", "Automação", "Inteligência artificial"],
  };

  return (
    <HomeMotion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Navbar homeMotion />
      <main>
        <Hero />
        <div className="home-overlap">
          <HomePortfolioBridge />
          <Services />
        </div>
        <Capabilities />
        <Automation />
        <div className="home-overlap">
          <SitesShowcase />
          <Projects />
        </div>
        <Process />
        <Differentials />
        <Founder />
        <BlogPreview />
        <FAQ />
        <ContactCTA />
      </main>
      <HomeExperience />
      <SiteOpening />
      <Footer />
    </HomeMotion>
  );
}

