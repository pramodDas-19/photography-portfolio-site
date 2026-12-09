"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Film, X } from "lucide-react";
import { SignedPortfolioItem } from "@/data/portfolio";
import { ProtectedImage } from "./ProtectedImage";

interface LightboxModalProps {
  items: SignedPortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const activeItem =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || activeIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 48) {
      if (delta < 0) {
        onNavigate((activeIndex + 1) % items.length);
      } else {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} — Media Viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onContextMenu={(e) => e.preventDefault()}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-charcoal/97 backdrop-blur-xl p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 z-20">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-grey">
              <span className="text-gold">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <span className="hidden sm:inline text-ivory/25">•</span>
              <span className="hidden sm:inline">{activeItem.category}</span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close media viewer"
              className="inline-flex items-center gap-2 border border-ivory/15 bg-charcoal/70 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Main Media Stage */}
          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            {/* Previous Button */}
            {items.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous work"
                className="absolute left-1 sm:left-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 bg-charcoal/70 text-ivory transition-all hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full w-full max-w-5xl items-center justify-center px-10 sm:px-16"
            >
              {activeItem.mediaType === "video" && activeItem.videoPreviewSrc ? (
                <div
                  className="protected-media relative w-full max-h-[72vh] aspect-video bg-black border border-ivory/10 shadow-2xl"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <video
                    src={activeItem.videoPreviewSrc}
                    poster={activeItem.lightboxSrc}
                    controls
                    autoPlay
                    playsInline
                    controlsList="nodownload noplaybackrate"
                    disablePictureInPicture
                    onContextMenu={(e) => e.preventDefault()}
                    className="h-full w-full object-contain pointer-events-auto!"
                  />
                </div>
              ) : (
                <div className="relative h-[68vh] sm:h-[74vh] w-full">
                  <ProtectedImage
                    src={activeItem.lightboxSrc}
                    alt={activeItem.alt}
                    sizes="90vw"
                    objectFit="contain"
                    className="h-full w-full"
                  />
                </div>
              )}
            </motion.div>

            {/* Next Button */}
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label="Next work"
                className="absolute right-1 sm:right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 bg-charcoal/70 text-ivory transition-all hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Editorial Caption Footer */}
          <div className="mx-auto flex w-full max-w-5xl flex-col sm:flex-row sm:items-end justify-between gap-3 border-t border-ivory/10 pt-4">
            <div>
              <div className="flex items-center gap-2.5">
                {activeItem.mediaType === "video" && (
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-gold">
                    <Film className="h-3 w-3" /> Cinema
                  </span>
                )}
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ivory">
                  {activeItem.title}
                </h3>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-grey font-light">
                {activeItem.caption}
              </p>
            </div>
            <div className="text-[11px] uppercase tracking-[0.24em] text-grey shrink-0">
              {activeItem.location} — {activeItem.year}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
