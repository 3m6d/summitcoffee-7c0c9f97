import beansInHands from "@/assets/gallery/beans-in-hands.jpg";
import pourOver from "@/assets/gallery/pour-over-250g.jpg";
import mountains from "@/assets/hero-mountains.jpg";

/** Cover image per article slug (src/data/articles.ts can't import assets). */
export const ARTICLE_IMAGES: Record<string, string> = {
  "specialty-grade-coffee-nepal": beansInHands,
  "best-quality-coffee-nepal": pourOver,
  "himalayan-belt-coffee": mountains,
};
