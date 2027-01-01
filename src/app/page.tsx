import React from "react";
import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { KineticMarquee } from "@/components/KineticMarquee";
import { StrategyProcess } from "@/components/StrategyProcess";
import { BentoStudio } from "@/components/BentoStudio";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { PortfolioAgent } from "@/components/PortfolioAgent";

export default function HomePage() {
  return (
    <SmoothScroll>
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <KineticMarquee />
        <StrategyProcess />
        <BentoStudio />
        <ExperienceSection />
        <Projects />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <PortfolioAgent />
    </SmoothScroll>
  );
}
