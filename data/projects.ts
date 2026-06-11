export const projects = [
  {
    slug: "nova-brand-identity",
    title: "NOVA BRAND IDENTITY",
    category: "BRANDING",
    year: 2024,
    description:
      "Complete visual identity system for a tech startup. Included logo, type system, color palette, and brand guidelines.",
    coverUrl: "https://picsum.photos/seed/nova/800/600",
    images: [
      "https://picsum.photos/seed/nova1/1200/800",
      "https://picsum.photos/seed/nova2/1200/800",
    ],
    featured: true,
  },
  {
    slug: "pulse-print-campaign",
    title: "PULSE PRINT CAMPAIGN",
    category: "PRINT",
    year: 2024,
    description:
      "Series of large-format posters for an independent music festival. Bold typography meets raw photography.",
    coverUrl: "https://picsum.photos/seed/pulse/800/600",
    images: [
      "https://picsum.photos/seed/pulse1/1200/800",
      "https://picsum.photos/seed/pulse2/1200/800",
    ],
    featured: false,
  },
  {
    slug: "arc-motion-reel",
    title: "ARC MOTION REEL",
    category: "MOTION",
    year: 2023,
    description:
      "Motion graphics package for a product launch. Kinetic type, 3D elements, and brand-aligned animation system.",
    coverUrl: "https://picsum.photos/seed/arc/800/600",
    images: [
      "https://picsum.photos/seed/arc1/1200/800",
      "https://picsum.photos/seed/arc2/1200/800",
    ],
    featured: true,
  },
]

export type Project = (typeof projects)[0]
