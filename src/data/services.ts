export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  eventTypeValue: string;
  description: string;
  deliverables: string;
  mediaId: string;
  alt: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "wedding-photography",
    number: "01",
    title: "Wedding Photography",
    eventTypeValue: "Wedding & Reception",
    description:
      "Multi-day editorial coverage blending timeless portraiture, unscripted documentary moments, and fine-art film aesthetics.",
    deliverables: "Bespoke Coverage • Editorial Albums • Cinema Reels",
    mediaId: "service-wedding",
    alt: "Editorial wedding couple portrait in soft natural light",
  },
  {
    id: "engagement-photography",
    number: "02",
    title: "Engagement Photography",
    eventTypeValue: "Engagement Session",
    description:
      "Intimate, location-driven sessions crafted in iconic architecture or quiet natural landscapes to tell your story before the aisle.",
    deliverables: "Art Direction • Destination Sessions • Fine Art Prints",
    mediaId: "service-engagement-v2",
    alt: "Couple walking together during an editorial engagement session",
  },
  {
    id: "corporate-events",
    number: "03",
    title: "Corporate Events",
    eventTypeValue: "Corporate Event",
    description:
      "Discreet, magazine-grade visual storytelling for executive summits, luxury brand launches, galas, and cultural institutions.",
    deliverables: "Same-Day Press Selects • Executive Portraits • Full Archive",
    mediaId: "service-corporate-v2",
    alt: "Luxury corporate gala reception with architectural lighting",
  },
  {
    id: "birthday-celebrations",
    number: "04",
    title: "Birthday Celebrations",
    eventTypeValue: "Birthday Celebration",
    description:
      "Vibrant, atmospheric documentation of milestone dinners, rooftop soirées, and private gatherings filled with warmth and style.",
    deliverables: "Candid Storytelling • Guest Portraits • Highlight Film",
    mediaId: "service-birthday-v2",
    alt: "Milestone birthday celebration with warm candlelight and toasts",
  },
  {
    id: "concert-live-events",
    number: "05",
    title: "Concert & Live Event Photography",
    eventTypeValue: "Concert & Live Event",
    description:
      "High-contrast, kinetic imagery from arenas, intimate jazz rooms, and festival stages—capturing the electricity between artist and crowd.",
    deliverables: "Stage & Backstage Access • Tour Reels • Press Licensing",
    mediaId: "service-concert-v2",
    alt: "Live concert performer silhouetted in dramatic stage lighting",
  },
  {
    id: "private-celebrations",
    number: "06",
    title: "Private Celebrations",
    eventTypeValue: "Private Celebration",
    description:
      "Confidential, white-glove photography for anniversaries, estate dinners, yacht gatherings, and family milestones requiring utmost discretion.",
    deliverables: "NDA-Protected Vault • Heirloom Books • Private Gallery",
    mediaId: "service-private-v2",
    alt: "Intimate private estate dinner under warm evening lights",
  },
];
