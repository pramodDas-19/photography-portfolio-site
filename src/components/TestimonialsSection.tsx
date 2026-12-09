"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/data/testimonials";

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = TESTIMONIALS_DATA.length;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        setStartIndex((prev) => (prev + 1) % total);
      } else {
        setStartIndex((prev) => (prev - 1 + total) % total);
      }
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, total]);

  const visibleCards = [
    TESTIMONIALS_DATA[startIndex % total],
    TESTIMONIALS_DATA[(startIndex + 1) % total],
    TESTIMONIALS_DATA[(startIndex + 2) % total],
  ];

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative bg-charcoal py-20 sm:py-28 lg:py-32 border-t border-gold/20 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Section Header + Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-gold mb-4">
              04 / Client Words
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.02em] text-ivory">
              Cherished <span className="italic text-gold-light">Stories</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 mr-2">
              {TESTIMONIALS_DATA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => setStartIndex(idx)}
                  className={`h-1.5 transition-all duration-300 ${
                    idx === startIndex
                      ? "w-7 bg-gold"
                      : "w-2 bg-ivory/20 hover:bg-ivory/45"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={() => setStartIndex((prev) => (prev - 1 + total) % total)}
              className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={() => setStartIndex((prev) => (prev + 1) % total)}
              className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3-Card Carousel Slider */}
        <AnimatePresence mode="wait">
          <motion.div
            key={startIndex}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {visibleCards.map((item, cardIdx) => (
              <article
                key={item.id}
                className={`${
                  cardIdx > 0 ? "hidden md:flex" : "flex"
                } flex-col justify-between border border-gold/20 bg-charcoal-light p-6 sm:p-8 transition-colors duration-300 hover:border-gold/55`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <Quote className="h-5 w-5 text-gold" />
                    {item.note && (
                      <span className="text-[9px] uppercase tracking-[0.22em] text-white/60 border border-gold/20 px-2.5 py-1">
                        {item.note}
                      </span>
                    )}
                  </div>

                  <blockquote className="font-serif text-xl sm:text-2xl font-light italic leading-relaxed text-ivory">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-8 border-t border-gold/20 pt-5">
                  <p className="font-serif text-lg sm:text-xl text-gold-light">
                    {item.clientName}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/60">
                    {item.eventType} — {item.location}
                  </p>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
