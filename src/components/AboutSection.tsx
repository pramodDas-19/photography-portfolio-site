"use client";

import { motion } from "framer-motion";
import { ABOUT_DATA } from "@/data/about";
import { ProtectedImage } from "./ProtectedImage";

interface AboutSectionProps {
  portraitSrc: string;
}

export function AboutSection({ portraitSrc }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-charcoal py-24 sm:py-32 lg:py-40 border-t border-gold/20 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetric Left Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="aspect-[4/5] w-full overflow-hidden border border-ivory/10">
                <ProtectedImage
                  src={portraitSrc}
                  alt={ABOUT_DATA.portraitAlt}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-full w-full"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none -bottom-4 -right-4 absolute hidden sm:block h-full w-full border border-gold/25 -z-10"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-white/60">
              <span>Aarav Mehra — Principal Photographer</span>
              <span className="text-gold">Mumbai • Udaipur</span>
            </div>
          </motion.div>

          {/* Asymmetric Right Editorial Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pl-6"
          >
            <p className="text-[11px] uppercase tracking-[0.34em] text-gold mb-4">
              02 / {ABOUT_DATA.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] tracking-[-0.015em] text-ivory">
              Behind Every Frame,
              <br />
              <span className="italic text-gold-light">
                There&apos;s a Story.
              </span>
            </h2>

            <p className="mt-8 text-base sm:text-lg leading-relaxed text-white/85 font-light">
              {ABOUT_DATA.introduction}
            </p>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/75 font-light">
              {ABOUT_DATA.biography}
            </p>

            <blockquote className="mt-8 border-l border-gold pl-6 py-1">
              <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-ivory">
                &ldquo;{ABOUT_DATA.philosophy}&rdquo;
              </p>
            </blockquote>

            {/* Experience & Achievements with Faint Warm Radial Glow */}
            <div className="relative mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-gold/20 pt-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 h-32 w-3/4 rounded-full bg-gold/10 blur-[70px]"
              />
              {ABOUT_DATA.achievements.map((item) => (
                <div key={item.label} className="relative z-10">
                  <p className="font-serif text-2xl sm:text-3xl text-gold">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/60 leading-snug">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
