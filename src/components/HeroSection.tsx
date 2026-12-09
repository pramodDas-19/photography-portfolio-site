"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ProtectedImage } from "./ProtectedImage";

interface HeroSlide {
  src: string;
  alt: string;
  label: string;
}

interface HeroSectionProps {
  heroSlides: HeroSlide[];
}

export function HeroSection({ heroSlides }: HeroSectionProps) {
  const [firstLine, secondLine] = siteConfig.tagline.split(". ");
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || heroSlides.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        setSlideIndex((prev) => (prev + 1) % heroSlides.length);
      } else {
        setSlideIndex(
          (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
        );
      }
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const activeSlide = heroSlides[slideIndex] ?? heroSlides[0];
  const nextHeroSlide =
    heroSlides.length > 1
      ? heroSlides[(slideIndex + 1) % heroSlides.length]
      : null;

  return (
    <section
      id="home"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-charcoal pt-28 pb-10 sm:pb-16"
    >
      {/* Full-Bleed Edge-to-Edge 4-Image Cinematic Slider */}
      <AnimatePresence mode="sync">
        {activeSlide && (
          <motion.div
            key={activeSlide.src}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-0"
          >
            <ProtectedImage
              src={activeSlide.src}
              alt={activeSlide.alt}
              sizes="100vw"
              priority
              showWatermark={false}
              className="h-full w-full"
              imgClassName="object-[center_35%]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preload next Hero slide invisibly for instant transitions */}
      {nextHeroSlide && (
        <link rel="preload" as="image" href={nextHeroSlide.src} />
      )}

      {/* Subtle 20% Dark Overlay + Bottom-Only Gradient Behind Headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-black/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] z-10 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/65 to-transparent"
      />
      {/* Faint Warm Radial Gold Glow Behind Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-10 h-[380px] w-[480px] z-10 rounded-full bg-gold/12 blur-[130px]"
      />

      {/* Minimal Editorial Content Anchored at Bottom */}
      <div className="relative z-20 mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-gold" />
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                {siteConfig.locations}
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] font-light leading-[0.95] tracking-[-0.02em] text-ivory"
            >
              {firstLine}.
              <br />
              <span className="italic font-normal text-gold-light">
                {secondLine}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.4 }}
              className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-white/75 font-light"
            >
              {siteConfig.heroSubheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-8 flex flex-wrap items-center gap-6"
            >
              <a
                href="#portfolio"
                className="inline-flex items-center gap-3 bg-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-charcoal transition-all duration-300 hover:bg-gold-light focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
              >
                <span>Explore Exhibition</span>
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 border-b border-ivory/40 pb-1 text-xs uppercase tracking-[0.24em] text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <span>Book Your Date</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Slide Controls & Scroll Cue */}
          <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-6">
            {activeSlide && (
              <div className="text-left lg:text-right">
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
                  {activeSlide.label}
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  {heroSlides.map((s, idx) => (
                    <button
                      key={s.label}
                      type="button"
                      aria-label={`Show hero photograph ${idx + 1}: ${s.label}`}
                      onClick={() => setSlideIndex(idx)}
                      className={`h-1 transition-all duration-300 ${
                        idx === slideIndex
                          ? "w-8 bg-gold"
                          : "w-3 bg-ivory/30 hover:bg-ivory/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            <a
              href="#portfolio"
              aria-label="Scroll to portfolio gallery"
              className="inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.28em] text-white/60 hover:text-gold transition-colors"
            >
              <span>Scroll to Works</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              >
                <ArrowDown className="h-3.5 w-3.5 text-gold" />
              </motion.span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
