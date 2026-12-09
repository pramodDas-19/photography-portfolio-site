"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";

interface ProtectedImageProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  showWatermark?: boolean;
  objectFit?: "cover" | "contain";
}

export function ProtectedImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  className = "",
  imgClassName = "",
  showWatermark = siteConfig.watermark.enabled,
  objectFit = "cover",
}: ProtectedImageProps) {
  return (
    <div
      className={`protected-media relative overflow-hidden ${className}`}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        unoptimized
        draggable={false}
        className={`${
          objectFit === "contain" ? "object-contain" : "object-cover"
        } select-none brightness-[1.05] saturate-[1.1] transition-transform duration-500 ease-out ${imgClassName}`}
      />

      {/* Transparent protective shield to prevent casual drag/save interactions */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-transparent"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      />

      {/* Subtle configurable photographer watermark */}
      {showWatermark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-end justify-end p-3 sm:p-4"
        >
          <span
            className="font-sans text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-ivory drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
            style={{ opacity: siteConfig.watermark.opacity }}
          >
            {siteConfig.watermark.text}
          </span>
        </div>
      )}
    </div>
  );
}
