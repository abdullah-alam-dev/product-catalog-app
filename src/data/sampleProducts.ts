import type { Product } from "@/types/product";

const unsplash = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=900&q=80`;

const day = (isoDate: string) => new Date(`${isoDate}T09:00:00Z`).getTime();

/** Seeded on a visitor's first load so the catalog never starts empty. */
export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "sample-headphones",
    title: "Aurora Wireless Headphones",
    price: 149,
    category: "Electronics",
    description:
      "Over-ear headphones with active noise cancelling, 40-hour battery life and plush memory-foam cushions for all-day listening.",
    image: unsplash("1505740420928-5e560c06d30e"),
    createdAt: day("2026-03-02"),
  },
  {
    id: "sample-runners",
    title: "Velocity Knit Runners",
    price: 119,
    category: "Fashion",
    description:
      "Lightweight knit running shoes with a responsive foam midsole and a breathable sock-like fit. Built for daily miles.",
    image: unsplash("1542291026-7eec264c27ff"),
    createdAt: day("2026-02-21"),
  },
  {
    id: "sample-instant-camera",
    title: "Instant Film Camera",
    price: 89.99,
    category: "Electronics",
    description:
      "Point, shoot and hold the moment in seconds. Autofocus lens, built-in flash and a self-timer for perfect group shots.",
    image: unsplash("1526170375885-4d8ecf77b99f"),
    createdAt: day("2026-02-14"),
  },
  {
    id: "sample-sunglasses",
    title: "Classic Polarized Sunglasses",
    price: 59,
    category: "Accessories",
    description:
      "Timeless acetate frames with polarized, UV400-rated lenses that cut glare on bright days. Includes a hard case.",
    image: unsplash("1572635196237-14b3f281503f"),
    createdAt: day("2026-02-09"),
  },
  {
    id: "sample-smartwatch",
    title: "Pulse Smartwatch",
    price: 249,
    category: "Electronics",
    description:
      "Track workouts, heart rate and sleep with a bright always-on display. Water resistant to 50 m with up to 18 hours of battery.",
    image: unsplash("1546868871-7041f2a55e12"),
    createdAt: day("2026-01-30"),
  },
  {
    id: "sample-parfum",
    title: "Noir Eau de Parfum",
    price: 95,
    category: "Beauty",
    description:
      "A warm, long-lasting fragrance with notes of bergamot, amber and vanilla, presented in a sculpted glass bottle.",
    image: unsplash("1585386959984-a4155224a1ad"),
    createdAt: day("2026-01-24"),
  },
  {
    id: "sample-floor-lamp",
    title: "Arc Floor Lamp",
    price: 129,
    category: "Home",
    description:
      "Matte steel floor lamp with an adjustable shade that directs warm light exactly where you need it. Bulb included.",
    image: unsplash("1507473885765-e6ed057f782c"),
    createdAt: day("2026-01-18"),
  },
  {
    id: "sample-backpack",
    title: "Trailhead Canvas Backpack",
    price: 79,
    category: "Accessories",
    description:
      "Water-resistant waxed canvas with leather straps, a padded laptop sleeve and plenty of pockets for weekend adventures.",
    image: unsplash("1491637639811-60e2756cc1c7"),
    createdAt: day("2026-01-11"),
  },
  {
    id: "sample-speaker",
    title: "Boom Portable Speaker",
    price: 99,
    category: "Electronics",
    description:
      "Rugged waterproof Bluetooth speaker with deep bass, 12 hours of playtime and a fabric finish that goes anywhere.",
    image: unsplash("1608043152269-423dbba4e7e1"),
    createdAt: day("2026-01-05"),
  },
  {
    id: "sample-sneakers",
    title: "Pastel Court Sneakers",
    price: 109,
    category: "Fashion",
    description:
      "Retro-inspired chunky sneakers with layered suede panels, a cushioned sole and playful pastel colour blocking.",
    image: unsplash("1560769629-975ec94e6a86"),
    createdAt: day("2025-12-28"),
  },
  {
    id: "sample-stool",
    title: "Birch Studio Stool",
    price: 65,
    category: "Home",
    description:
      "Solid birch stool with a whitewashed finish. Works as extra seating, a plant stand or a bedside table.",
    image: unsplash("1503602642458-232111445657"),
    createdAt: day("2025-12-19"),
  },
  {
    id: "sample-mug",
    title: "Minimal Ceramic Mug",
    price: 18,
    category: "Home",
    description:
      "Hand-glazed stoneware mug that holds 350 ml of your favourite brew. Dishwasher and microwave safe.",
    image: unsplash("1514228742587-6b1558fcca3d"),
    createdAt: day("2025-12-10"),
  },
];

/** Image URLs offered by the form's "Use a sample image" helper. */
export const SAMPLE_IMAGE_URLS = [
  unsplash("1587829741301-dc798b83add3"),
  unsplash("1553062407-98eeb64c6a62"),
  unsplash("1523275335684-37898b6baf30"),
  unsplash("1556228578-8c89e6adf883"),
];
