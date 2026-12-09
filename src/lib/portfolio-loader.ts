import "server-only";
import { PORTFOLIO_ITEMS, SignedPortfolioItem } from "@/data/portfolio";
import { SERVICES_DATA, ServiceItem } from "@/data/services";
import { signMediaUrl } from "@/lib/media-signing";

export interface SignedServiceItem extends ServiceItem {
  previewSrc: string;
}

export function getSignedPortfolioData(): {
  heroSlides: { src: string; alt: string; label: string }[];
  aboutPortraitSrc: string;
  portfolioItems: SignedPortfolioItem[];
  services: SignedServiceItem[];
} {
  const heroSlides = [
    {
      src: signMediaUrl("hero-enhanced-2", "hero"),
      alt: "Indian bride and groom exchanging floral garlands beneath falling rose petals",
      label: "Jaipur — Varmala",
    },
    {
      src: signMediaUrl("hero-enhanced-4", "hero"),
      alt: "Royal Indian wedding pheras beneath cascading jasmine and rose garlands",
      label: "Jodhpur — Royal Pheras",
    },
    {
      src: signMediaUrl("hero-enhanced-1", "hero"),
      alt: "Indian bride in crimson embroidered veil bathed in golden-hour sunlight",
      label: "Udaipur — Golden Hour",
    },
    {
      src: signMediaUrl("hero-enhanced-3", "hero"),
      alt: "Bride and groom holding hands beside the river in traditional wedding attire",
      label: "Rishikesh — Sacred Vows",
    },
  ];
  const aboutPortraitSrc = signMediaUrl("about-photographer", "lightbox");

  const portfolioItems: SignedPortfolioItem[] = PORTFOLIO_ITEMS.map((item) => ({
    ...item,
    thumbSrc: signMediaUrl(item.id, "thumb"),
    previewSrc: signMediaUrl(item.id, "grid"),
    lightboxSrc: signMediaUrl(item.id, "lightbox"),
  }));

  const services: SignedServiceItem[] = SERVICES_DATA.map((service) => ({
    ...service,
    previewSrc: signMediaUrl(service.mediaId, "grid"),
  }));

  return {
    heroSlides,
    aboutPortraitSrc,
    portfolioItems,
    services,
  };
}
