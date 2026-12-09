"use client";

import { useState } from "react";
import { SignedPortfolioItem } from "@/data/portfolio";
import { SignedServiceItem } from "@/lib/portfolio-loader";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { PortfolioSection } from "./PortfolioSection";
import { AboutSection } from "./AboutSection";
import { ServicesSection } from "./ServicesSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";

interface HeroSlide {
  src: string;
  alt: string;
  label: string;
}

interface PortfolioExperienceProps {
  heroSlides: HeroSlide[];
  aboutPortraitSrc: string;
  portfolioItems: SignedPortfolioItem[];
  services: SignedServiceItem[];
}

export function PortfolioExperience({
  heroSlides,
  aboutPortraitSrc,
  portfolioItems,
  services,
}: PortfolioExperienceProps) {
  const [selectedEventType, setSelectedEventType] = useState("Wedding & Reception");

  const handleEnquireService = (eventTypeValue: string) => {
    setSelectedEventType(eventTypeValue);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-charcoal text-ivory">
      <Navbar />
      <main>
        <HeroSection heroSlides={heroSlides} />
        <PortfolioSection items={portfolioItems} />
        <AboutSection portraitSrc={aboutPortraitSrc} />
        <ServicesSection
          services={services}
          onEnquireService={handleEnquireService}
        />
        <TestimonialsSection />
        <ContactSection
          eventType={selectedEventType}
          onEventTypeChange={setSelectedEventType}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
