/**
 * Single source of truth for page titles, descriptions and structured data.
 * Used at runtime by <Seo /> and at build time by the prerender step in
 * vite.config.ts (which writes a static HTML file per page so search engines
 * and social previews see the right tags without running JavaScript).
 *
 * Keep this file free of asset imports and "@/" aliases — vite.config imports it.
 */
import { SITE } from "./site";
import { articles } from "../data/articles";

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  /** Short visible text for crawlers that don't run JS (inside <noscript>). */
  summary: string;
  noindex?: boolean;
  changefreq?: "weekly" | "monthly";
  priority?: number;
  jsonLd?: Record<string, unknown>[];
}

export const OG_IMAGE = `${SITE.url}/og-image.jpg`;

/** Kept in sync with src/data/products.ts (that file imports images, so it can't be used here). */
export const SEO_PRODUCTS = [
  { id: "kavre", name: "Kavre Arabica", district: "Kavre", altitude: "1,200 masl", notes: "slight citrus, lime water, peanut and chocolate; light-bodied, clean and citric-forward" },
  { id: "gorkha", name: "Gorkha Arabica", district: "Gorkha", altitude: "1,400 masl", notes: "toffee, orange peel and cocoa" },
  { id: "lamjung", name: "Lamjung Arabica", district: "Lamjung", altitude: "up to 1,600 masl", notes: "jasmine, bergamot and red apple" },
] as const;

export const PRICE_PER_KG_NPR = 3200;
export const PRICE_500G_NPR = 1950;
export const PRICE_250G_NPR = 999;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/summit-logo.jpg`,
  email: SITE.email,
  ...(SITE.phoneDisplay ? { telephone: SITE.phoneDisplay } : {}),
  address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: "NP" },
  sameAs: [SITE.facebook, SITE.instagram],
  description: SITE.defaultDescription,
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  publisher: { "@id": `${SITE.url}/#organization` },
  inLanguage: "en",
};

const breadcrumb = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: `${SITE.url}${item.path}`,
  })),
});

const productSchema = (p: (typeof SEO_PRODUCTS)[number]) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: `${p.name} Coffee – ${p.district}, Nepal`,
  description: `Single-origin Arabica coffee grown in ${p.district}, Nepal at ${p.altitude}, roasted to order. Notes of ${p.notes}.`,
  image: [`${SITE.url}/og-image.jpg`],
  brand: { "@type": "Brand", name: SITE.name },
  category: "Coffee beans",
  countryOfOrigin: "NP",
  url: `${SITE.url}/shop/${p.id}`,
  offers: {
    "@type": "AggregateOffer",
    lowPrice: PRICE_250G_NPR,
    highPrice: PRICE_PER_KG_NPR,
    priceCurrency: "NPR",
    offerCount: 3,
    offers: [
      { grams: 1000, price: PRICE_PER_KG_NPR },
      { grams: 500, price: PRICE_500G_NPR },
      { grams: 250, price: PRICE_250G_NPR },
    ].map(({ grams, price }) => ({
      "@type": "Offer",
      name: `${grams === 1000 ? "1 kg" : `${grams} g`} bag`,
      price,
      priceCurrency: "NPR",
      availability: "https://schema.org/InStock",
      url: `${SITE.url}/shop/${p.id}`,
      seller: { "@id": `${SITE.url}/#organization` },
      eligibleQuantity: { "@type": "QuantitativeValue", value: grams, unitCode: "GRM" },
    })),
  },
});

const PRICE_LINE = "1 kg Rs 3,200 · 500 g Rs 1,950 · 250 g Rs 999";

export const PAGES: PageSeo[] = [
  {
    path: "/",
    title: "Summit Nepali Coffee | Specialty Arabica Roasted to Order in Nepal",
    description: SITE.defaultDescription,
    summary:
      `Summit Nepali Coffee roasts single-origin Arabica from Kavre (1,200 masl), Gorkha (1,400 masl) and Lamjung (up to 1,600 masl) in our own factory on a 15 kg commercial roaster, with over 12 years of roasting experience. ${PRICE_LINE}, for retail and wholesale. Custom roast profiles for cafés.`,
    changefreq: "weekly",
    priority: 1,
    jsonLd: [organization, website],
  },
  {
    path: "/shop",
    title: "Shop Nepali Coffee Beans – Kavre, Gorkha & Lamjung | Summit Nepali Coffee",
    description:
      "Order single-origin Nepali Arabica: Kavre, Gorkha and Lamjung. 1 kg Rs 3,200, 500 g Rs 1,950, 250 g Rs 999. Light, medium, dark or custom roast, whole bean or ground. Nationwide delivery.",
    summary:
      `Shop Nepali specialty coffee: Kavre Arabica (1,200 masl), Gorkha Arabica (1,400 masl) and Lamjung Arabica (up to 1,600 masl). ${PRICE_LINE}. Retail and wholesale. Choose light, medium, dark or a custom roast.`,
    changefreq: "weekly",
    priority: 0.9,
    jsonLd: [
      breadcrumb([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }]),
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: SEO_PRODUCTS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE.url}/shop/${p.id}`,
          name: p.name,
        })),
      },
    ],
  },
  ...SEO_PRODUCTS.map((p) => ({
    path: `/shop/${p.id}`,
    title: `${p.name} Coffee (${p.altitude}) – ${p.district}, Nepal | Summit Nepali Coffee`,
    description: `${p.name}: single-origin coffee from ${p.district}, Nepal, grown at ${p.altitude}. Notes of ${p.notes}. From Rs 999 (250 g). Roasted to order.`,
    summary: `${p.name} — single-origin Arabica from ${p.district}, Nepal, grown at ${p.altitude}. Tasting notes: ${p.notes}. ${PRICE_LINE}. Roasted to order in our own factory.`,
    changefreq: "monthly" as const,
    priority: 0.8,
    jsonLd: [
      productSchema(p),
      breadcrumb([
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop" },
        { name: p.name, path: `/shop/${p.id}` },
      ]),
    ],
  })),
  {
    path: "/story",
    title: "Our Story – From Himalayan Farms to Your Cup | Summit Nepali Coffee",
    description:
      "How Summit Nepali Coffee goes from cherries picked in Kavre, Gorkha and Lamjung to beans roasted in our own factory by a roaster with 12+ years of experience.",
    summary:
      "The journey of Summit Nepali Coffee: hand-picked cherries from Kavre, Gorkha and Lamjung, processed with care and roasted in our own factory on a 15 kg commercial roaster.",
    changefreq: "monthly",
    priority: 0.7,
    jsonLd: [breadcrumb([{ name: "Home", path: "/" }, { name: "Our Story", path: "/story" }])],
  },
  {
    path: "/contact",
    title: "Contact, Wholesale & Custom Roasting | Summit Nepali Coffee",
    description:
      "Wholesale coffee for cafés, hotels and offices in Nepal. Custom roast profiles on our 15 kg roaster, green beans, and retail orders. Get in touch.",
    summary:
      "Contact Summit Nepali Coffee for wholesale supply, custom roast profiles roasted on our 15 kg commercial roaster, green coffee, or retail questions.",
    changefreq: "monthly",
    priority: 0.7,
    jsonLd: [breadcrumb([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])],
  },
  {
    path: "/journal",
    title: "Journal – Nepali Specialty Coffee Guides | Summit Nepali Coffee",
    description:
      "Guides to specialty grade coffee in Nepal, the country's best quality coffee by district, and how the Himalayan belt shapes Nepali Arabica.",
    summary: articles.map((a) => `${a.title}. ${a.excerpt}`).join(" "),
    changefreq: "weekly",
    priority: 0.7,
    jsonLd: [
      breadcrumb([{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }]),
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: `${SITE.name} Journal`,
        url: `${SITE.url}/journal`,
        publisher: { "@id": `${SITE.url}/#organization` },
        blogPost: articles.map((a) => ({
          "@type": "BlogPosting",
          headline: a.title,
          url: `${SITE.url}/journal/${a.slug}`,
          datePublished: a.published,
        })),
      },
    ],
  },
  ...articles.map((a) => ({
    path: `/journal/${a.slug}`,
    title: `${a.seoTitle} | Summit Nepali Coffee`,
    description: a.description,
    summary: `${a.title}. ${a.excerpt}`,
    changefreq: "monthly" as const,
    priority: 0.7,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: a.title,
        description: a.description,
        keywords: a.keywords.join(", "),
        datePublished: a.published,
        dateModified: a.updated,
        inLanguage: "en",
        image: [OG_IMAGE],
        mainEntityOfPage: `${SITE.url}/journal/${a.slug}`,
        author: { "@id": `${SITE.url}/#organization` },
        publisher: { "@id": `${SITE.url}/#organization` },
      },
      breadcrumb([
        { name: "Home", path: "/" },
        { name: "Journal", path: "/journal" },
        { name: a.title, path: `/journal/${a.slug}` },
      ]),
    ],
  })),
  {
    path: "/admin",
    title: "Admin | Summit Nepali Coffee",
    description: "Order management.",
    summary: "",
    noindex: true,
  },
];

export const NOT_FOUND_SEO: PageSeo = {
  path: "/404",
  title: "Page not found | Summit Nepali Coffee",
  description: SITE.defaultDescription,
  summary: "",
  noindex: true,
};

export const getPageSeo = (path: string): PageSeo => {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return PAGES.find((p) => p.path === clean) ?? NOT_FOUND_SEO;
};
