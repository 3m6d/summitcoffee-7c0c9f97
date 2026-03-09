import coffeeBag1 from "@/assets/coffee-bag-1.png";
import coffeeBag2 from "@/assets/coffee-bag-2.png";
import coffeeBag3 from "@/assets/coffee-bag-3.png";

export type RoastLevel = "light" | "medium" | "dark";

export interface Product {
  id: string;
  name: string;
  origin: string;
  altitude: string;
  defaultRoast: RoastLevel;
  price: number;
  image: string;
  tastingNotes: Record<RoastLevel, string>;
  description: string;
  process: string;
  variety: string;
}

export const products: Product[] = [
  {
    id: "nuwakot-reserve",
    name: "Nuwakot Reserve",
    origin: "Nuwakot, Nepal",
    altitude: "1,600m",
    defaultRoast: "dark",
    price: 24,
    image: coffeeBag1,
    tastingNotes: {
      light: "Honey · Bergamot · Lemon zest",
      medium: "Caramel · Toasted almond · Dried fig",
      dark: "Dark chocolate · Walnut · Brown sugar",
    },
    description: "A bold, full-bodied roast from the terraced hills of Nuwakot. Sun-dried and hand-sorted by families who have farmed these slopes for generations.",
    process: "Glacial Washed",
    variety: "Arabica SL28",
  },
  {
    id: "himalayan-morning",
    name: "Himalayan Morning",
    origin: "Sindhupalchok, Nepal",
    altitude: "1,500m",
    defaultRoast: "light",
    price: 22,
    image: coffeeBag2,
    tastingNotes: {
      light: "Honey · Citrus blossom · Jasmine",
      medium: "Stone fruit · Toffee · Chamomile",
      dark: "Roasted hazelnut · Maple · Cocoa",
    },
    description: "A bright, delicate roast washed in glacial streams at the foot of the Langtang range. The cleanest cup you'll ever taste.",
    process: "Glacial Washed",
    variety: "Arabica Typica",
  },
  {
    id: "summit-dark",
    name: "Summit Dark",
    origin: "Gorkha, Nepal",
    altitude: "1,700m",
    defaultRoast: "dark",
    price: 26,
    image: coffeeBag3,
    tastingNotes: {
      light: "Green apple · Floral · White tea",
      medium: "Praline · Orange peel · Spice",
      dark: "Smoked cedar · Molasses · Black cherry",
    },
    description: "Our darkest roast, grown in the shadow of Manaslu. Intense, smoky, and unforgettable. For those who seek the summit.",
    process: "Natural Sun-Dried",
    variety: "Arabica Bourbon",
  },
];

export const brewingRecommendations: Record<RoastLevel, { method: string; gear: string; reason: string }> = {
  light: {
    method: "Pour-Over (V60 / Chemex)",
    gear: "Summit Ceramic Pour-Over Dripper",
    reason: "A light roast's delicate florals and bright acidity shine through a slow, controlled pour-over extraction. The paper filter keeps the cup crystal clear.",
  },
  medium: {
    method: "AeroPress / Clever Dripper",
    gear: "Summit AeroPress Travel Kit",
    reason: "Medium roasts have the widest flavor range. The AeroPress gives you full control over immersion time, bringing out caramel sweetness and balanced body.",
  },
  dark: {
    method: "French Press / Moka Pot",
    gear: "Summit Copper French Press",
    reason: "A high-altitude bean deserves a full-immersion extraction. The French Press highlights chocolatey undertones and delivers a rich, velvety body.",
  },
};
