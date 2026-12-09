export const PORTFOLIO_CATEGORIES = [
  "All",
  "Weddings & Receptions",
  "Engagements",
  "Corporate Events",
  "Birthday Celebrations",
  "Concerts & Live Events",
  "Private Celebrations",
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  mediaType: "image" | "video";
  location: string;
  year: string;
  caption: string;
  alt: string;
  duration?: string;
}

export interface SignedPortfolioItem extends PortfolioItem {
  thumbSrc: string;
  previewSrc: string;
  lightboxSrc: string;
  videoPreviewSrc?: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "portfolio-01",
    title: "The Grand Staircase Entrance",
    category: "Weddings & Receptions",
    mediaType: "image",
    location: "Udaipur, India",
    year: "2026",
    caption: "A regal twilight entrance framed by classical stone and warm candlelight.",
    alt: "Luxury bride and groom descending a grand staircase in editorial wedding attire",
  },
  {
    id: "portfolio-02",
    title: "Petal Shower During Pheras",
    category: "Weddings & Receptions",
    mediaType: "image",
    location: "Jaipur, India",
    year: "2026",
    caption: "Cascading rose petals and sacred firelight capturing the joy of the ceremony.",
    alt: "Bride and groom surrounded by a shower of rose petals during wedding pheras",
  },
  {
    id: "portfolio-03",
    title: "Fairytale Royal Celebration",
    category: "Weddings & Receptions",
    mediaType: "image",
    location: "Jodhpur, India",
    year: "2026",
    caption: "Palace courtyards illuminated in golden evening light for the royal vows.",
    alt: "Royal Indian wedding ceremony set against palace architecture",
  },
  {
    id: "portfolio-04",
    title: "Promises in Gold & Henna",
    category: "Engagements",
    mediaType: "image",
    location: "New Delhi, India",
    year: "2026",
    caption: "An intimate study of clasped hands, heirloom gold, and quiet devotion.",
    alt: "Close-up editorial portrait of couple holding hands with intricate wedding details",
  },
  {
    id: "portfolio-05",
    title: "Marigold & Morning Sun",
    category: "Birthday Celebrations",
    mediaType: "image",
    location: "Udaipur, India",
    year: "2026",
    caption: "Vibrant marigold canopies and golden courtyard light for a daytime gathering.",
    alt: "Vibrant marigold floral canopy and traditional celebration courtyard decor",
  },
  {
    id: "portfolio-06",
    title: "The Floral Mandap Sanctuary",
    category: "Private Celebrations",
    mediaType: "image",
    location: "Rishikesh, India",
    year: "2025",
    caption: "Bespoke botanical architecture designed for an intimate family ceremony.",
    alt: "Intricately decorated floral mandap sanctuary prepared for a private ceremony",
  },
  {
    id: "portfolio-07",
    title: "Five Days of Heritage",
    category: "Weddings & Receptions",
    mediaType: "image",
    location: "Florence, Italy",
    year: "2026",
    caption: "Multi-day editorial storytelling from quiet morning rituals to midnight.",
    alt: "Editorial multi-day wedding celebration moment in warm light",
  },
  {
    id: "portfolio-08",
    title: "Payal & Harish — Evening Vows",
    category: "Private Celebrations",
    mediaType: "image",
    location: "Westlake Village, CA",
    year: "2025",
    caption: "A private estate celebration blending heritage ritual with modern cinema.",
    alt: "Couple celebrating at an intimate luxury estate reception",
  },
  {
    id: "portfolio-09",
    title: "Imperial Ballroom Illumination",
    category: "Corporate Events",
    mediaType: "image",
    location: "Mumbai, India",
    year: "2025",
    caption: "Architectural chandeliers and floral installations for a black-tie evening gala.",
    alt: "Grand illuminated event hall decorated with chandeliers and florals",
  },
  {
    id: "portfolio-10",
    title: "Velvet Dusk Portrait",
    category: "Engagements",
    mediaType: "image",
    location: "Agra, India",
    year: "2026",
    caption: "Quiet poise before the evening festivities begin, bathed in amber light.",
    alt: "Editorial portrait of an engaged couple in traditional luxury attire",
  },
  {
    id: "portfolio-11",
    title: "Timeless Bridal Reverie",
    category: "Weddings & Receptions",
    mediaType: "image",
    location: "Lake Como, Italy",
    year: "2026",
    caption: "Soft natural window light revealing silk, embroidery, and serene anticipation.",
    alt: "Editorial wedding photography portrait in soft natural light",
  },
  {
    id: "portfolio-12",
    title: "Gala Stage Architecture",
    category: "Corporate Events",
    mediaType: "image",
    location: "Bengaluru, India",
    year: "2026",
    caption: "Sculpted floral backdrops and warm theatrical lighting for keynote evenings.",
    alt: "Luxury event stage decoration with architectural florals and lighting",
  },
  {
    id: "portfolio-13",
    title: "Sangeet Stage & Spotlight",
    category: "Concerts & Live Events",
    mediaType: "image",
    location: "Dubai, UAE",
    year: "2026",
    caption: "Kinetic stage lighting and live musical energy filling the night air.",
    alt: "Live celebration stage illuminated by dramatic spotlights and evening crowd",
  },
  {
    id: "portfolio-14",
    title: "Midnight Soirée Toast",
    category: "Birthday Celebrations",
    mediaType: "image",
    location: "London, UK",
    year: "2026",
    caption: "Warm evening portraiture and unscripted laughter beneath crystal lights.",
    alt: "Guests celebrating an evening milestone event in warm ambient light",
  },
  {
    id: "portfolio-15",
    title: "Golden Hour Jubilee",
    category: "Birthday Celebrations",
    mediaType: "image",
    location: "Goa, India",
    year: "2025",
    caption: "Sun-drenched celebration moments framed in candid editorial style.",
    alt: "Joyful milestone birthday celebration captured in warm golden light",
  },
  {
    id: "portfolio-16",
    title: "Symphony Under Spotlights",
    category: "Concerts & Live Events",
    mediaType: "image",
    location: "London, UK",
    year: "2026",
    caption: "Front-row atmosphere capturing the pulse between stage and audience.",
    alt: "Live concert performance under dramatic atmospheric stage lights",
  },
  {
    id: "portfolio-17",
    title: "Estate Candlelight Dinner",
    category: "Private Celebrations",
    mediaType: "image",
    location: "Provence, France",
    year: "2025",
    caption: "Long-table intimacy beneath linen canopies and flickering taper candles.",
    alt: "Intimate private celebration dinner setting with warm candlelight",
  },
  {
    id: "portfolio-18",
    title: "The Unscripted Frame",
    category: "Weddings & Receptions",
    mediaType: "image",
    location: "Paris, France",
    year: "2026",
    caption: "Fleeting glances and genuine emotion preserved in classic film tones.",
    alt: "Candid editorial wedding photography moment",
  },
  {
    id: "portfolio-19",
    title: "Rose Petal Blessing",
    category: "Engagements",
    mediaType: "image",
    location: "Jaipur, India",
    year: "2026",
    caption: "A joyful embrace beneath cascading rose petals and cheering guests.",
    alt: "Couple embracing beneath a shower of rose petals",
  },
  {
    id: "portfolio-20",
    title: "Golden Hour Bridal Veil",
    category: "Engagements",
    mediaType: "image",
    location: "Udaipur, India",
    year: "2026",
    caption: "Warm sunset light illuminating crimson embroidery and serene grace.",
    alt: "Indian bride in crimson embroidered veil bathed in golden-hour sunlight",
  },
];
