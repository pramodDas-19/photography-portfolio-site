"use client";

import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.whatsappMessage
  )}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-gold/20 bg-charcoal pt-16 pb-10">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-gold/20">
          {/* Column 1 — Brand Identity */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-block">
              <p className="font-serif text-2xl tracking-[0.18em] text-ivory">
                {siteConfig.brandName}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.32em] text-gold">
                {siteConfig.brandSubtitle}
              </p>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75 font-light">
              {siteConfig.heroSubheadline}
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-white/60">
              {siteConfig.locations}
            </p>
          </div>

          {/* Column 2 — Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-gold mb-5">
              Explore
            </h3>
            <ul className="space-y-3">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ivory/80 hover:text-gold transition-colors font-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-gold mb-5">
              Commissions
            </h3>
            <ul className="space-y-3 text-sm text-ivory/80 font-light">
              <li>
                <a href="#services" className="hover:text-gold transition-colors">
                  Royal &amp; Destination Weddings
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold transition-colors">
                  Engagements &amp; Pre-Wedding
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold transition-colors">
                  Corporate &amp; Cultural Galas
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold transition-colors">
                  Private Estate Celebrations
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — Studio Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-gold mb-5">
              Atelier Studio
            </h3>
            <ul className="space-y-3.5 text-sm text-ivory/80 font-light">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <span>{siteConfig.contact.studioAddress}</span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold shrink-0" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <Mail className="h-4 w-4 text-gold shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-4 text-[11px] uppercase tracking-[0.22em]">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory/80 hover:text-gold transition-colors"
              >
                Instagram
              </a>
              <span className="text-ivory/20">•</span>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory/80 hover:text-gold transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-white/60">
          <p>
            © 2026 {siteConfig.brandName}. All photographs &amp; films
            protected.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2 text-ivory/80 hover:text-gold transition-colors focus:outline-none focus-visible:underline"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-gold" />
          </button>
        </div>
      </div>
    </footer>
  );
}
