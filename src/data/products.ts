import summitBag from "@/assets/summit-bag-1kg.webp";

export type RoastLevel = "light" | "medium" | "dark";

/** Retail price per bag (NPR). Keep in sync with src/config/seo.ts and public/api/lib/bootstrap.php. */
export const PRICE_PER_KG_NPR = 3200;
export const PRICE_500G_NPR = 1950;
export const PRICE_250G_NPR = 999;

export const PACK_SIZES = [
  { id: "1kg", label: "1 kg", price: PRICE_PER_KG_NPR },
  { id: "500g", label: "500 g", price: PRICE_500G_NPR },
  { id: "250g", label: "250 g", price: PRICE_250G_NPR },
] as const;
export type PackSizeId = (typeof PACK_SIZES)[number]["id"];

export const GRIND_OPTIONS = [
  { id: "whole", label: "Whole bean" },
  { id: "espresso", label: "Ground – Espresso" },
  { id: "filter", label: "Ground – Filter / Pour-over" },
  { id: "french-press", label: "Ground – French press" },
] as const;
export type GrindId = (typeof GRIND_OPTIONS)[number]["id"];

export const ROAST_OPTIONS: { level: RoastLevel; label: string; color: string }[] = [
  { level: "light", label: "Light", color: "#C4A882" },
  { level: "medium", label: "Medium", color: "#8C6B50" },
  { level: "dark", label: "Dark", color: "#3D2517" },
];

export const formatNpr = (amount: number) => `Rs ${amount.toLocaleString("en-IN")}`;

export interface Product {
  id: string;
  name: string;
  district: string;
  origin: string;
  altitude: string;
  altitudeMeters: number;
  defaultRoast: RoastLevel;
  image: string;
  tastingNotes: Record<RoastLevel, string>;
  description: string;
}

/** Kavre's cupping profile; it is the same whichever roast is selected. */
const KAVRE_PROFILE =
  "Slight citrus · Grassy · Peanut & chocolate aroma · Lime water · Light body · Vegetal · Clean, citric-forward";

export const products: Product[] = [
  {
    id: "kavre",
    name: "Kavre Arabica",
    district: "Kavre",
    origin: "Kavrepalanchok, Nepal",
    altitude: "1,200 masl",
    altitudeMeters: 1200,
    defaultRoast: "medium",
    image: summitBag,
    tastingNotes: {
      light: KAVRE_PROFILE,
      medium: KAVRE_PROFILE,
      dark: KAVRE_PROFILE,
    },
    description:
      "Grown at 1,200 masl in the hills of Kavrepalanchok. A light-bodied, clean and citric-forward Arabica, with peanut and chocolate in the aroma and a lime-water brightness in the cup.",
  },
  {
    id: "gorkha",
    name: "Gorkha Arabica",
    district: "Gorkha",
    origin: "Gorkha, Nepal",
    altitude: "1,400 masl",
    altitudeMeters: 1400,
    defaultRoast: "medium",
    image: summitBag,
    tastingNotes: {
      light: "Stone fruit · Floral · Honey",
      medium: "Toffee · Orange peel · Cocoa",
      dark: "Cocoa · Molasses · Spice",
    },
    description:
      "Grown at 1,400 masl in the Gorkha hills. Sweet and rounded with a clean finish — a favourite for cafés building a house espresso.",
  },
  {
    id: "lamjung",
    name: "Lamjung Arabica",
    district: "Lamjung",
    origin: "Lamjung, Nepal",
    altitude: "up to 1,600 masl",
    altitudeMeters: 1600,
    defaultRoast: "light",
    image: summitBag,
    tastingNotes: {
      light: "Jasmine · Bergamot · Lemon zest",
      medium: "Red apple · Caramel · Hazelnut",
      dark: "Bittersweet chocolate · Walnut · Maple",
    },
    description:
      "Our highest-grown coffee, from farms in Lamjung reaching 1,600 masl. Slower ripening gives a brighter, more complex cup — at its best as a light or medium roast.",
  },
];

/** Old product URLs from the previous site, mapped so shared links still work. */
export const LEGACY_PRODUCT_IDS: Record<string, string> = {
  "nuwakot-reserve": "kavre",
  "himalayan-morning": "lamjung",
  "summit-dark": "gorkha",
};

export const brewingRecommendations: Record<RoastLevel, { method: string; reason: string }> = {
  light: {
    method: "Pour-Over (V60 / Chemex)",
    reason:
      "A light roast's delicate florals and bright acidity shine through a slow, controlled pour-over extraction. The paper filter keeps the cup crystal clear.",
  },
  medium: {
    method: "AeroPress / Espresso",
    reason:
      "Medium roasts have the widest flavour range. AeroPress or espresso brings out caramel sweetness and a balanced body.",
  },
  dark: {
    method: "French Press / Moka Pot",
    reason:
      "Full-immersion extraction highlights chocolatey undertones and delivers a rich, velvety body.",
  },
};
