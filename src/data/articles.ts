/**
 * Journal articles. Plain data only: no asset imports or "@/" aliases, because
 * src/config/seo.ts (imported by vite.config.ts) reads this file to build the
 * pre-rendered pages and sitemap. Images are mapped by slug in pages/Article.tsx.
 *
 * Inline links in paragraphs and list items use Markdown syntax: [label](/path).
 */
export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export interface Article {
  slug: string;
  title: string;
  /** <title> tag; keep under ~65 characters before the brand suffix. */
  seoTitle: string;
  /** Meta description; ~150–160 characters. */
  description: string;
  excerpt: string;
  keywords: string[];
  published: string; // YYYY-MM-DD
  updated: string;
  readMinutes: number;
  imageAlt: string;
  body: ArticleBlock[];
}

export const articles: Article[] = [
  {
    slug: "specialty-grade-coffee-nepal",
    title: "Specialty Grade Coffee in Nepal: What It Means and How to Find It",
    seoTitle: "Specialty Grade Coffee in Nepal – A Buyer's Guide",
    description:
      "What makes coffee 'specialty grade', how Nepali Arabica is graded and cupped, and what to ask before you buy specialty coffee in Nepal.",
    excerpt:
      "“Specialty” is a grade, not a slogan. Here is what the term actually means, how Nepali Arabica earns it, and how to tell the real thing from a label.",
    keywords: [
      "specialty coffee Nepal",
      "specialty grade coffee",
      "Nepali Arabica",
      "SCA cupping score",
      "buy specialty coffee Kathmandu",
    ],
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 6,
    imageAlt: "Roasted Nepali Arabica beans held in cupped hands",
    body: [
      { type: "p", text: "Walk into any supermarket in Kathmandu and you will see the word “specialty” on coffee bags. It sounds good, but it has a specific meaning. Specialty grade is a quality standard set by the Specialty Coffee Association (SCA), and a coffee either meets it or it does not. This guide explains what the grade involves, why Nepal is well placed to produce it, and how to buy with confidence." },
      { type: "h2", text: "What “specialty grade” actually means" },
      { type: "p", text: "Two checks decide whether a coffee is specialty grade. The first happens before roasting: a sample of green (unroasted) beans is inspected for defects. Under the SCA's green grading method, a 350 g sample of specialty-grade coffee should have no primary defects—such as fully black or sour beans, or foreign matter—and no more than five full defects in total." },
      { type: "p", text: "The second check is cupping. Trained tasters brew the coffee in a standard way and score it on fragrance, flavour, aftertaste, acidity, body, balance, sweetness, uniformity and clean cup. A coffee that scores 80 points or more out of 100 is considered specialty. Most coffee sold around the world scores below that line." },
      { type: "quote", text: "Specialty is earned lot by lot. The same farm can produce a specialty lot one season and a commercial lot the next." },
      { type: "h2", text: "Why Nepal is a natural home for specialty Arabica" },
      { type: "p", text: "Nepal grows almost exclusively Arabica, the species prized for sweetness and complexity. Coffee here is grown by smallholder farmers on terraced hillsides in the mid-hills, usually between about 800 and 1,600 metres above sea level. At that elevation, cool nights slow the ripening of the coffee cherry, which gives the bean more time to develop sugars and acidity—two qualities cuppers reward." },
      { type: "p", text: "Most Nepali farms are small and use few or no synthetic inputs. Cherries are typically picked by hand, which means pickers can select ripe fruit rather than stripping whole branches. Selective picking is one of the simplest ways to reduce defects, and it is the norm here rather than the exception." },
      { type: "h2", text: "How processing protects quality" },
      { type: "p", text: "Great cherries can still become ordinary coffee if they are processed carelessly. Most Nepali coffee is washed: the fruit is pulped, the beans are fermented to loosen the sticky mucilage, then washed and dried slowly. Washed coffees tend to taste clean and bright, which shows off the floral and citrus notes higher-grown Nepali lots are known for. Drying matters too—beans need to reach a stable moisture level so they do not develop mould or flat, papery flavours in storage." },
      { type: "h2", text: "Roasting: where specialty can be lost" },
      { type: "p", text: "Roasting is the last step where quality can be gained or thrown away. A specialty lot that is roasted too dark tastes mostly of the roast. A lot roasted too fast can taste grassy or sour. That is why we roast to order on our own 15 kg commercial drum roaster, with a head roaster who has more than 12 years of experience building profiles for each origin and each brew method." },
      { type: "h2", text: "How to buy specialty coffee in Nepal" },
      { type: "ul", items: [
        "Look for a named origin. “Nepali coffee” is a start; a district such as Kavre, Gorkha or Lamjung is better.",
        "Check the altitude. Higher-grown lots generally have more acidity and complexity.",
        "Ask for the roast date, not just a best-before date. Whole beans are at their best roughly one to four weeks after roasting.",
        "Prefer whole beans and grind just before brewing; ground coffee loses aroma within days.",
        "Ask how the coffee was processed and who roasted it. A specialty roaster will be happy to tell you.",
      ] },
      { type: "p", text: "Our single-origin [Kavre](/shop/kavre), [Gorkha](/shop/gorkha) and [Lamjung](/shop/lamjung) coffees list their district and altitude, and every bag is roasted to order. Cafés that want a dedicated profile can [request a custom roast](/contact?enquiry=wholesale)." },
    ],
  },
  {
    slug: "best-quality-coffee-nepal",
    title: "Nepal's Best Quality Coffee: A Guide to the Districts, Flavours and Roasts",
    seoTitle: "Nepal's Best Quality Coffee – Districts, Flavours & Roasts",
    description:
      "A guide to Nepal's best quality coffee: where it grows, how altitude shapes flavour in Kavre, Gorkha and Lamjung, and how to choose and brew it.",
    excerpt:
      "From the hills of Kavre to the high farms of Lamjung, here is how to find Nepal's best coffee—and how to get the most out of it at home.",
    keywords: [
      "best coffee in Nepal",
      "best quality coffee Nepal",
      "Nepali coffee brands",
      "Kavre coffee",
      "Gorkha coffee",
      "Lamjung coffee",
    ],
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 7,
    imageAlt: "Pour-over coffee brewing beside a 250 g bag of Summit Nepali Coffee",
    body: [
      { type: "p", text: "Nepal's coffee story is young. Coffee is widely said to have arrived in 1938, when a hermit named Hira Giri planted seeds in Gulmi district. Commercial growing only took off decades later, and Nepal still produces a tiny amount compared with large origins. That small scale is part of what makes the best Nepali coffee special: it comes from family farms, is picked by hand, and is rarely blended away into anonymous commodity lots." },
      { type: "h2", text: "What “best quality” really comes down to" },
      { type: "p", text: "There is no single best Nepali coffee, but the best lots share the same foundations:" },
      { type: "ul", items: [
        "Altitude: cooler, higher farms ripen cherries slowly, building sweetness and acidity.",
        "Ripe, hand-picked cherries: fewer under-ripe beans means fewer astringent, grassy flavours.",
        "Careful processing and drying: clean fermentation and even drying keep the cup bright and stable.",
        "Fresh, skilled roasting: the roast should reveal the origin, not cover it.",
        "Traceability: you should know which district—ideally which area—your coffee came from.",
      ] },
      { type: "h2", text: "Where Nepal's coffee grows" },
      { type: "p", text: "Coffee is grown across Nepal's mid-hills, from Gulmi, Palpa and Syangja in the west to Kaski, Lamjung, Gorkha, Nuwakot, Sindhupalchok and Kavre further east. Each district has its own mix of altitude, rainfall and soil, which is why single-origin Nepali coffees can taste so different from one another. We source from three districts and keep them separate so you can taste the difference." },
      { type: "h2", text: "Kavre: clean and citric-forward (1,200 masl)" },
      { type: "p", text: "Grown in the hills of Kavrepalanchok, east of Kathmandu, our [Kavre Arabica](/shop/kavre) is light-bodied and bright. Peanut and chocolate come through in the aroma; in the cup it is clean and citric-forward, with slight citrus, a lime-water freshness and gentle grassy, vegetal notes. It shines as pour-over or filter." },
      { type: "h2", text: "Gorkha: sweet and rounded (1,400 masl)" },
      { type: "p", text: "A little higher, [Gorkha Arabica](/shop/gorkha) is sweeter and more structured. Expect toffee, orange peel and cocoa at a medium roast. Its balance and clean finish make it a favourite for cafés building a house espresso." },
      { type: "h2", text: "Lamjung: bright and complex (up to 1,600 masl)" },
      { type: "p", text: "Our highest-grown coffee, [Lamjung Arabica](/shop/lamjung), ripens most slowly. Lightly roasted, it shows jasmine, bergamot and lemon zest; at a medium roast, red apple, caramel and hazelnut. If you brew pour-over or AeroPress, start here." },
      { type: "h2", text: "Choosing a roast" },
      { type: "ul", items: [
        "Light roast: the most origin character—floral, fruity, tea-like. Best for pour-over and filter.",
        "Medium roast: sweetness and balance. The most versatile choice for home espresso, moka pot and French press.",
        "Dark roast: chocolate, molasses and body. Good with milk and for strong, traditional brews.",
      ] },
      { type: "h2", text: "Getting the best cup at home" },
      { type: "p", text: "Buy whole beans, store them in an airtight bag away from light and heat, and grind just before brewing. A good starting ratio is 1 g of coffee to 15–16 g of water for filter, using water just off the boil. Taste, then adjust: grind finer if the cup is sour or thin, coarser if it is bitter or harsh." },
      { type: "p", text: "Every bag we sell is roasted to order and available in 1 kg, 500 g and 250 g. [Browse the collection](/shop) or read about [what makes coffee specialty grade](/journal/specialty-grade-coffee-nepal)." },
    ],
  },
  {
    slug: "himalayan-belt-coffee",
    title: "Himalayan Belt Coffee: How the Mountains Shape Nepal's Arabica",
    seoTitle: "Himalayan Belt Coffee – How the Mountains Shape the Cup",
    description:
      "Why coffee from the Himalayan belt tastes the way it does: latitude, altitude, monsoon rains and terraced farms in Nepal's mid-hills.",
    excerpt:
      "Nepal grows coffee further from the equator than most origins. Here is how latitude, altitude and the monsoon combine to shape Himalayan Arabica.",
    keywords: [
      "Himalayan coffee",
      "Himalayan belt coffee",
      "Himalayan Arabica",
      "high altitude coffee Nepal",
      "mountain grown coffee",
    ],
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 6,
    imageAlt: "Himalayan mountains above the coffee-growing hills of Nepal",
    body: [
      { type: "p", text: "Most of the world's coffee grows in the “bean belt” between the Tropics of Cancer and Capricorn. Nepal sits just north of that band, at roughly 26 to 30 degrees north, on the southern slopes of the Himalaya. Growing coffee this far from the equator, in the shadow of the world's highest mountains, gives Himalayan Arabica a character of its own." },
      { type: "h2", text: "Latitude does the work of altitude" },
      { type: "p", text: "Near the equator, the finest coffees are often grown at 1,800 metres or higher to find cool enough nights. In Nepal, the higher latitude means the mid-hills are already cool at 1,000 to 1,600 metres. The result is similar to very high-grown coffee elsewhere: cherries ripen slowly, and slow ripening builds the sugars and acids that make a cup sweet, bright and layered." },
      { type: "h2", text: "The monsoon and the dry season" },
      { type: "p", text: "The Himalayan belt has a clear rhythm. The summer monsoon brings most of the year's rain, feeding flowering and cherry development. Then come the cool, dry months, when the cherries finish ripening and harvest typically runs through the winter. Dry, sunny weather at harvest time is a gift for processing, because beans can be dried slowly and evenly—essential for a clean, stable coffee." },
      { type: "h2", text: "Terraces, shade and smallholders" },
      { type: "p", text: "Himalayan coffee is not grown on vast plantations. It grows on terraces cut into hillsides, often alongside fruit trees, millet and vegetables, and frequently under the shade of larger trees. Shade slows ripening further and protects plants from temperature swings. Because farms are small and family-run, cherries are usually picked by hand, a few ripe ones at a time." },
      { type: "h2", text: "What Himalayan Arabica tastes like" },
      { type: "p", text: "No two farms are identical, but Himalayan coffees tend to share a few traits:" },
      { type: "ul", items: [
        "Gentle, clean acidity rather than sharp sourness.",
        "Sweetness that reads as honey, caramel or brown sugar.",
        "Light floral or tea-like notes in higher-grown lots.",
        "A smooth, medium body that suits both filter and espresso.",
      ] },
      { type: "h2", text: "Three altitudes, three expressions" },
      { type: "p", text: "Our coffees show how much a few hundred metres can change the cup. [Kavre](/shop/kavre) at 1,200 masl is light-bodied, clean and citric-forward. [Gorkha](/shop/gorkha) at 1,400 masl is sweeter and rounder, with toffee and cocoa. [Lamjung](/shop/lamjung), grown up to 1,600 masl, is the most floral and complex. Tasting them side by side is the easiest way to understand Himalayan coffee." },
      { type: "h2", text: "Protecting a fragile origin" },
      { type: "p", text: "Coffee in the Himalayan belt faces real pressures: changing rainfall, younger people leaving farming, and the challenge of reaching buyers who will pay for quality. Buying traceable, single-origin Nepali coffee—roasted in Nepal—keeps more of the value close to the farms that grow it." },
      { type: "p", text: "Learn more about [our journey from farm to cup](/story), or [browse the collection](/shop)." },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const formatArticleDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
