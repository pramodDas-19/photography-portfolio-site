import "server-only";

export interface VaultEntry {
  /**
   * Filename inside the private server-side `images/` directory.
   * Files in `images/` are outside `public/` and never directly exposed.
   */
  fileName: string;
}

/**
 * Server-only media registry mapped to all 20 local files in `c:\Users\ASUS\Downloads\photography\images`.
 */
export const PRIVATE_MEDIA_VAULT: Record<string, VaultEntry> = {
  // Hero 4-slide showcase (4 enhanced photographs)
  "hero-enhanced-1": {
    fileName: "hero-enhanced-1.jpg",
  },
  "hero-enhanced-2": {
    fileName: "hero-enhanced-2.jpg",
  },
  "hero-enhanced-3": {
    fileName: "hero-enhanced-3.jpg",
  },
  "hero-enhanced-4": {
    fileName: "hero-enhanced-4.jpg",
  },

  // Portfolio items — ALL 20 local images from `images/`
  "portfolio-01": {
    fileName:
      "Royal Wedding Entrance Pose ❤️✨ _ Luxury Indian Bride & Groom Staircase Photography Inspiration.jpg",
  },
  "portfolio-02": {
    fileName: "Enchanting Wedding Ceremony_ Flower Shower During Pheras.jpg",
  },
  "portfolio-03": {
    fileName: "Fairytale royal indian wedding.jpg",
  },
  "portfolio-04": {
    fileName: "20 Soul-Stirring Hand Portraits That Show The….jpg",
  },
  "portfolio-05": {
    fileName:
      "Vibrant Marigold Haldi Decor _ Traditional Indian Wedding Floral Setup.jpg",
  },
  "portfolio-06": {
    fileName: "Indian Wedding Mandap Decor.jpg",
  },
  "portfolio-07": {
    fileName: "An Indian Wedding Spanning 5 Days!.jpg",
  },
  "portfolio-08": {
    fileName:
      "Four Seasons, Westlake Village Indian Wedding _ Payal & Harish.jpg",
  },
  "portfolio-09": {
    fileName: "wedding event hall decor 😍 _ wedding hall decoration.jpg",
  },
  "portfolio-10": {
    fileName: "#indianbride #indiangroom #wedding #indianwedding….jpg",
  },
  "portfolio-11": {
    fileName: "Wedding Photography _ 2026 _ Wedding Vibes.jpg",
  },
  "portfolio-12": {
    fileName: "Stage Decoration Wedding Bridal….jpg",
  },
  "portfolio-13": {
    fileName: "837317755758373988.jpg",
  },
  "portfolio-14": {
    fileName: "1061582943431727350.jpg",
  },
  "portfolio-15": {
    fileName: "1048705463250110450.jpg",
  },
  "portfolio-16": {
    fileName: "606789749821038196.jpg",
  },
  "portfolio-17": {
    fileName: "861454235009294075.jpg",
  },
  "portfolio-18": {
    fileName: "wedding photography.jpg",
  },
  "portfolio-19": {
    fileName: "❤️❤️.jpg",
  },
  "portfolio-20": {
    fileName: "hero-enhanced-1.jpg",
  },

  // About photographer portrait
  "about-photographer": {
    fileName: "wedding photography.jpg",
  },

  // Services supporting imagery (1 kept same + 5 uploaded)
  "service-wedding": {
    fileName: "Wedding Photography _ 2026 _ Wedding Vibes.jpg",
  },
  "service-engagement-v2": {
    fileName: "service-engagement-v2.jpg",
  },
  "service-corporate-v2": {
    fileName: "service-corporate-v2.jpg",
  },
  "service-birthday-v2": {
    fileName: "service-birthday-v2.jpg",
  },
  "service-concert-v2": {
    fileName: "service-concert-v2.jpg",
  },
  "service-private-v2": {
    fileName: "service-private-v2.jpg",
  },
};
