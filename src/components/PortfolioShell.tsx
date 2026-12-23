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
import { TerminalPreloader } from "./ui/TerminalPreloader";
import { TopoContourBackground } from "./ui/TopoContourBackground";

export function PortfolioShell() {
  const [emailOpen, setEmailOpen] = useState(false);

  return (
    <>
      <TerminalPreloader />
      <SkipLink />
      <Navbar onOpenEmail={() => setEmailOpen(true)} />
      <main id="main-content">
        <HeroSection />
        <div className="relative bg-surface-main">
          <TopoContourBackground />
          <div className="relative z-10">
            <div className="snap-section lg:flex lg:min-h-[calc(100dvh-4rem)] lg:flex-col">
              <AboutJourneySection />
              <SkillsMarquee />
            </div>
            <ProjectsSection />
            <HousePriceDemoSection />
            <ContactSection onOpenEmail={() => setEmailOpen(true)} />
          </div>
        </div>
      </main>
      <Footer />
      <EmailDialog open={emailOpen} onClose={() => setEmailOpen(false)} />
    </>
  );
}
