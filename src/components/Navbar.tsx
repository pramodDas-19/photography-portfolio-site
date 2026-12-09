"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#0E0E0E]/92 backdrop-blur-lg border-b border-gold/25 py-4 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
            : "bg-[#0E0E0E]/65 backdrop-blur-md border-b border-gold/15 py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#home"
            className="group flex flex-col focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-[0.18em] text-ivory transition-colors group-hover:text-gold">
              {siteConfig.brandName}
            </span>
            <span className="text-[9px] tracking-[0.35em] text-gold uppercase">
              {siteConfig.brandSubtitle}
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-9"
          >
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-xs uppercase tracking-[0.22em] text-ivory transition-colors hover:text-gold after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full focus:outline-none focus-visible:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 text-ivory hover:text-gold transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-charcoal/98 backdrop-blur-lg flex flex-col items-center justify-center px-6 md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col items-center gap-8"
            >
              {siteConfig.navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06, duration: 0.35 }}
                  onClick={() => setMobileOpen(false)}
                  className="font-serif text-3xl tracking-[0.12em] text-ivory hover:text-gold transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-14 text-center">
              <p className="text-[11px] uppercase tracking-[0.28em] text-grey">
                {siteConfig.locations}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
