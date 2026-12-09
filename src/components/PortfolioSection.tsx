"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PortfolioCategory,
  SignedPortfolioItem,
} from "@/data/portfolio";
import { ProtectedImage } from "./ProtectedImage";
import { LightboxModal } from "./LightboxModal";

interface PortfolioSectionProps {
  items: SignedPortfolioItem[];
}

export function PortfolioSection({ items }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("All");
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [stagePaused, setStagePaused] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const safeCarouselIndex =
    filteredItems.length > 0 ? carouselIndex % filteredItems.length : 0;

  const activeSlide = filteredItems[safeCarouselIndex];

  useEffect(() => {
    if (filteredItems.length <= 1 || stagePaused || lightboxIndex !== null) {
      return;
    }
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % filteredItems.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [filteredItems.length, stagePaused, lightboxIndex]);
  const prevSlide =
    filteredItems.length > 1
      ? filteredItems[
          (safeCarouselIndex - 1 + filteredItems.length) % filteredItems.length
        ]
      : null;
  const nextSlide =
    filteredItems.length > 1
      ? filteredItems[(safeCarouselIndex + 1) % filteredItems.length]
      : null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || filteredItems.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        setCarouselIndex((prev) => (prev + 1) % filteredItems.length);
      } else {
        setCarouselIndex(
          (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    }
    touchStartX.current = null;
  };

  // Duplicate items for seamless infinite continuous slider
  const marqueeTrack = useMemo(
    () => [
      ...filteredItems.map((item, idx) => ({ item, originalIndex: idx })),
      ...filteredItems.map((item, idx) => ({ item, originalIndex: idx })),
    ],
    [filteredItems]
  );

  return (
    <section
      id="portfolio"
      className="relative bg-charcoal-light py-24 sm:py-32 lg:py-36 border-t border-gold/20 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-gold mb-4">
              01 / Curated Exhibition
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-[-0.02em] text-ivory">
              Selected <span className="italic text-gold-light">Works</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/75 font-light">
            Explore {filteredItems.length} curated{" "}
            {filteredItems.length === 1 ? "photograph" : "photographs"}—framed
            first on our exhibition stage, followed by our compact gallery and
            continuous filmstrip reel.
          </p>
        </div>

        {/* Category Filter Navigation — Horizontal Swipe Slider on Mobile, Wrapped on Desktop */}
        <div
          role="tablist"
          aria-label="Portfolio Categories"
          className="mb-10 sm:mb-14 flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-3 overflow-x-auto whitespace-nowrap no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 border-b border-gold/20 pb-5 sm:pb-6"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setCarouselIndex(0);
                  setLightboxIndex(null);
                }}
                className={`relative shrink-0 px-4 py-2 text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] border transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                  isActive
                    ? "border-gold text-charcoal"
                    : "border-gold/20 text-white/70 hover:border-gold/50 hover:text-ivory sm:border-transparent"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePortfolioCategory"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 bg-gold"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* PART 1 — CINEMATIC HORIZONTAL CAROUSEL STAGE */}
        {activeSlide && (
          <div
            onMouseEnter={() => setStagePaused(true)}
            onMouseLeave={() => setStagePaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="mb-20 sm:mb-24"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
                Featured Stage —{" "}
                {String(safeCarouselIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredItems.length).padStart(2, "0")}
              </span>

              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous featured photograph"
                    onClick={() =>
                      setCarouselIndex(
                        (prev) =>
                          (prev - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next featured photograph"
                    onClick={() =>
                      setCarouselIndex(
                        (prev) => (prev + 1) % filteredItems.length
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Centerpiece Stage with Flanking Dimmed Previews */}
            <div className="relative flex items-center justify-center gap-5 lg:gap-8">
              {prevSlide && (
                <button
                  type="button"
                  aria-label={`Previous: ${prevSlide.title}`}
                  onClick={() =>
                    setCarouselIndex(
                      (prev) =>
                        (prev - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  className="hidden lg:block relative w-1/5 aspect-[3/4] shrink-0 overflow-hidden opacity-35 scale-[0.94] transition-all duration-500 hover:opacity-65 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <ProtectedImage
                    src={prevSlide.previewSrc}
                    alt={prevSlide.alt}
                    sizes="20vw"
                    showWatermark={false}
                    className="h-full w-full"
                  />
                </button>
              )}

              <div className="w-full lg:w-3/5 max-w-4xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(safeCarouselIndex)}
                      aria-label={`Open ${activeSlide.title} in fullscreen lightbox`}
                      className="group relative block w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden border border-ivory/15 bg-charcoal-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <ProtectedImage
                        src={activeSlide.lightboxSrc}
                        alt={activeSlide.alt}
                        sizes="(max-width: 1024px) 100vw, 65vw"
                        className="h-full w-full"
                        imgClassName="group-hover:scale-[1.02] group-hover:brightness-110"
                      />
                      <span className="pointer-events-none absolute bottom-4 right-4 z-30 inline-flex items-center gap-2 border border-ivory/25 bg-charcoal/80 px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                        <Expand className="h-3 w-3 text-gold" />
                        <span>View Fullscreen</span>
                      </span>
                    </button>

                    <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-gold/20 pb-5">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-gold mb-1">
                          {activeSlide.category}
                        </p>
                        <h3 className="font-serif text-3xl sm:text-4xl font-normal text-ivory">
                          {activeSlide.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-white/75 font-light">
                          {activeSlide.caption}
                        </p>
                      </div>
                      <p className="text-xs uppercase tracking-[0.22em] text-white/60 shrink-0">
                        {activeSlide.location} — {activeSlide.year}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {nextSlide && (
                <button
                  type="button"
                  aria-label={`Next: ${nextSlide.title}`}
                  onClick={() =>
                    setCarouselIndex((prev) => (prev + 1) % filteredItems.length)
                  }
                  className="hidden lg:block relative w-1/5 aspect-[3/4] shrink-0 overflow-hidden opacity-35 scale-[0.94] transition-all duration-500 hover:opacity-65 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <ProtectedImage
                    src={nextSlide.previewSrc}
                    alt={nextSlide.alt}
                    sizes="20vw"
                    showWatermark={false}
                    className="h-full w-full"
                  />
                </button>
              )}
            </div>

            {filteredItems.length > 1 && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
                {filteredItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Jump to slide ${idx + 1}: ${item.title}`}
                    onClick={() => setCarouselIndex(idx)}
                    className={`h-1.5 transition-all duration-300 ${
                      idx === safeCarouselIndex
                        ? "w-8 bg-gold"
                        : "w-2 bg-ivory/20 hover:bg-ivory/45"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* PART 2A — COMPACT GALLERY GRID */}
        <div className="border-t border-gold/20 pt-12">
          <div className="mb-8 flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.34em] text-gold">
              Exhibition Gallery ({filteredItems.length})
            </p>
            <span className="hidden sm:inline text-xs text-white/60 font-light">
              Click any frame to open fullscreen
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.03, 0.2) }}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View ${item.title} (${item.category})`}
                  className="relative aspect-[4/5] w-full overflow-hidden border border-ivory/10 bg-charcoal-light transition-colors duration-300 group-hover:border-gold/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <ProtectedImage
                    src={item.previewSrc}
                    alt={item.alt}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.04] group-hover:brightness-110"
                  />
                  <span className="pointer-events-none absolute top-3 right-3 z-30 inline-flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/75 text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5 text-gold" />
                  </span>
                </button>
                <div className="mt-2.5 flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-base sm:text-lg text-ivory truncate group-hover:text-gold-light transition-colors">
                    {item.title}
                  </h3>
                  <span className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-grey">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* PART 2B — CONTINUOUSLY MOVING FILMSTRIP SLIDER */}
      {filteredItems.length > 1 && (
        <div
          className="mt-16 sm:mt-20 border-y border-gold/20 bg-charcoal/60 py-8"
          onMouseEnter={() => setMarqueePaused(true)}
          onMouseLeave={() => setMarqueePaused(false)}
        >
          <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14 mb-5 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.32em] text-gold">
              Continuous Reel — Hover to Pause
            </span>
            <span className="text-[10px] uppercase tracking-[0.24em] text-white/60">
              Click any frame to view
            </span>
          </div>

          <div className="relative w-full overflow-hidden">
            <div
              className="flex w-max gap-4 sm:gap-5 animate-marquee"
              style={{
                animationPlayState: marqueePaused ? "paused" : "running",
              }}
            >
              {marqueeTrack.map(({ item, originalIndex }, trackIdx) => (
                <button
                  key={`${item.id}-${trackIdx}`}
                  type="button"
                  onClick={() => setLightboxIndex(originalIndex)}
                  aria-label={`Open ${item.title} from continuous reel`}
                  className="group relative w-52 sm:w-64 aspect-[4/3] shrink-0 overflow-hidden border border-ivory/10 bg-charcoal transition-colors hover:border-gold/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <ProtectedImage
                    src={item.previewSrc}
                    alt={item.alt}
                    sizes="260px"
                    showWatermark={false}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.05] group-hover:brightness-110"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Immersive Fullscreen Lightbox */}
      <LightboxModal
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </section>
  );
}
