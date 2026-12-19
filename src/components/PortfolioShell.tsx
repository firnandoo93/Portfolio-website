"use client";

import { useState } from "react";
import { Footer } from "./layout/Footer";
import { Navbar } from "./layout/Navbar";
import { SkipLink } from "./layout/SkipLink";
import { AboutJourneySection } from "./sections/AboutJourneySection";
import { ContactSection } from "./sections/ContactSection";
import { HeroSection } from "./sections/HeroSection";
import { HousePriceDemoSection } from "./sections/HousePriceDemoSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { SkillsMarquee } from "./sections/SkillsMarquee";
import { EmailDialog } from "./ui/EmailDialog";

export function PortfolioShell() {
  const [emailOpen, setEmailOpen] = useState(false);

  return (
    <>
      <SkipLink />
      <Navbar onOpenEmail={() => setEmailOpen(true)} />
      <main id="main-content">
        <HeroSection />
        <AboutJourneySection />
        <SkillsMarquee />
        <ProjectsSection />
        <HousePriceDemoSection />
        <ContactSection onOpenEmail={() => setEmailOpen(true)} />
      </main>
      <Footer />
      <EmailDialog open={emailOpen} onClose={() => setEmailOpen(false)} />
    </>
  );
}
