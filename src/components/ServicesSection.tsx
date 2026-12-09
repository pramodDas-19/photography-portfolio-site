"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SignedServiceItem } from "@/lib/portfolio-loader";
import { ProtectedImage } from "./ProtectedImage";

interface ServicesSectionProps {
  services: SignedServiceItem[];
  onEnquireService: (eventTypeValue: string) => void;
}

export function ServicesSection({
  services,
  onEnquireService,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative bg-charcoal-light py-24 sm:py-32 lg:py-36 border-t border-gold/20"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-gold mb-4">
              03 / Bespoke Commissions
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-[-0.02em] text-ivory">
              Curated <span className="italic text-gold-light">Services</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/75 font-light">
            Every commission is tailored to the architecture, tempo, and
            intimacy of your gathering. Limited to twenty-four celebrations per
            year.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: idx * 0.06 }}
              className="group flex flex-col border border-gold/20 bg-charcoal/80 transition-colors duration-500 hover:border-gold/60"
            >
              {/* Supporting Photograph */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <ProtectedImage
                  src={service.previewSrc}
                  alt={service.alt}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="h-full w-full"
                  imgClassName="group-hover:scale-[1.05] group-hover:brightness-110"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 z-20 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent"
                />
                <span className="pointer-events-none absolute top-4 left-4 z-30 font-serif text-lg italic text-gold">
                  {service.number}
                </span>
              </div>

              {/* Editorial Card Content */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ivory transition-colors group-hover:text-gold-light">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 font-light">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-gold/20">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/60 mb-5">
                    {service.deliverables}
                  </p>
                  <button
                    type="button"
                    onClick={() => onEnquireService(service.eventTypeValue)}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold transition-colors hover:text-ivory focus:outline-none focus-visible:underline"
                  >
                    <span>Enquire About This Commission</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
