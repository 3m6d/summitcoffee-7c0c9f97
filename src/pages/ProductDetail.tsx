import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Factory, Flame } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OrderForm, { type RoastChoice } from "@/components/OrderForm";
import NotFound from "@/pages/NotFound";
import nepalSvg from "@/assets/nepal-districts.svg";
import {
  products,
  brewingRecommendations,
  LEGACY_PRODUCT_IDS,
  ROAST_OPTIONS,
  PACK_SIZES,
  GRIND_OPTIONS,
  formatNpr,
  type PackSizeId,
  type GrindId,
} from "@/data/products";

const chip = (active: boolean) => ({
  borderColor: active ? "hsl(var(--accent))" : "hsl(var(--border))",
  backgroundColor: active ? "hsl(var(--accent) / 0.1)" : "transparent",
});

const ProductDetail = () => {
  const { id = "" } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const [roast, setRoast] = useState<RoastChoice>(product?.defaultRoast || "medium");
  const [size, setSize] = useState<PackSizeId>("1kg");
  const [grind, setGrind] = useState<GrindId>("whole");
  const [qty, setQty] = useState(1);

  if (!product) {
    if (LEGACY_PRODUCT_IDS[id]) return <Navigate to={`/shop/${LEGACY_PRODUCT_IDS[id]}`} replace />;
    return <NotFound />;
  }

  const brewRoast = roast === "custom" ? "medium" : roast;
  const brew = brewingRecommendations[brewRoast];
  const pack = PACK_SIZES.find((p) => p.id === size)!;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A0F0A" }}>
      <Navbar />

      {/* Nepal map background */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
        <img src={nepalSvg} alt="" className="w-[65vw] max-w-2xl h-auto opacity-[0.04]"
          style={{ filter: "brightness(0.5) sepia(0.3)" }}
        />
      </div>

      <main className="relative z-10 pt-28 pb-24">
        <div className="container mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-10">
            <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors font-body text-sm">
              <ArrowLeft size={16} /> Back to Collection
            </Link>
          </nav>

          {/* ---- Section 1: Core Product ---- */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto mb-16">
            {/* Image */}
            <div className="flex items-center justify-center rounded-xl p-12 lg:sticky lg:top-28 lg:self-start"
              style={{ backgroundColor: "hsl(var(--mocha))" }}
            >
              <img src={product.image} alt={`${product.name} – coffee from ${product.origin}`}
                className="h-72 md:h-96 object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center">
              <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">{product.origin}</p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-2">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-6">
                <div className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="none" className="text-accent" aria-hidden="true">
                    <path d="M6 1L11 11H1L6 1Z" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                  <span className="font-body text-sm text-accent font-medium">{product.altitude}</span>
                </div>
                <span className="text-muted-foreground/30 hidden sm:inline">·</span>
                <span className="font-body text-sm text-muted-foreground">100% Arabica</span>
                <span className="text-muted-foreground/30 hidden sm:inline">·</span>
                <span className="font-body text-sm text-muted-foreground">Roasted to order</span>
              </div>

              <p className="font-body text-foreground/70 leading-relaxed mb-8">{product.description}</p>

              {/* Roast selector */}
              <fieldset className="mb-6">
                <legend className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3">Choose Your Roast</legend>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {ROAST_OPTIONS.map((r) => (
                    <button key={r.level} type="button" onClick={() => setRoast(r.level)} aria-pressed={roast === r.level}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-sm border transition-all duration-500" style={chip(roast === r.level)}>
                      <span className="block w-4 h-4 rounded-full" style={{ backgroundColor: r.color }} />
                      <span className={`font-body text-sm ${roast === r.level ? "text-foreground font-medium" : "text-muted-foreground"}`}>{r.label}</span>
                    </button>
                  ))}
                  <button type="button" onClick={() => setRoast("custom")} aria-pressed={roast === "custom"}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-sm border transition-all duration-500" style={chip(roast === "custom")}>
                    <Flame size={16} className="text-accent" />
                    <span className={`font-body text-sm ${roast === "custom" ? "text-foreground font-medium" : "text-muted-foreground"}`}>Custom profile</span>
                  </button>
                </div>
              </fieldset>

              {/* Tasting notes / custom roast note */}
              <div className="mb-6 p-4 rounded-lg border" style={{ borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card))" }}>
                {roast === "custom" ? (
                  <>
                    <p className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">Custom roasting</p>
                    <p className="font-body text-sm text-foreground/80 leading-relaxed">
                      Tell us your brew method and the flavour you're after. Our roaster — 12+ years at the drum — will build a profile for you on our 15 kg commercial roaster.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">Tasting Notes</p>
                    <p className="font-display text-lg text-foreground italic">{product.tastingNotes[roast]}</p>
                  </>
                )}
              </div>

              {/* Bag size */}
              <fieldset className="mb-6">
                <legend className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3">Bag Size</legend>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {PACK_SIZES.map((p) => (
                    <button key={p.id} type="button" onClick={() => setSize(p.id)} aria-pressed={size === p.id}
                      className="px-3 py-3 rounded-sm border text-center transition-all duration-300" style={chip(size === p.id)}>
                      <span className="block font-body text-sm text-foreground font-medium">{p.label}</span>
                      <span className="block font-body text-xs text-muted-foreground mt-0.5">{p.price ? formatNpr(p.price) : "Price on request"}</span>
                    </button>
                  ))}
                </div>
                <p className="font-body text-xs text-muted-foreground mt-2">500 g and 250 g bags are available for both retail and wholesale — we'll confirm the price with you.</p>
              </fieldset>

              {/* Grind */}
              <div className="mb-6">
                <label htmlFor="grind" className="block font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3">Grind</label>
                <select id="grind" value={grind} onChange={(e) => setGrind(e.target.value as GrindId)}
                  className="w-full bg-transparent border rounded-sm px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-accent"
                  style={{ borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card))" }}>
                  {GRIND_OPTIONS.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
                </select>
              </div>

              {/* Price + Qty */}
              <div className="flex items-center gap-6">
                <span className="font-display text-4xl font-bold text-accent">
                  {pack.price ? formatNpr(pack.price * qty) : "On request"}
                </span>
                <div className="flex items-center border rounded-sm" style={{ borderColor: "hsl(var(--border))" }}>
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}
                    className="px-3 py-2 text-muted-foreground hover:text-foreground transition-colors font-body">−</button>
                  <span className="px-4 py-2 font-body text-foreground min-w-[3rem] text-center" aria-live="polite">{qty}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setQty(Math.min(500, qty + 1))}
                    className="px-3 py-2 text-muted-foreground hover:text-foreground transition-colors font-body">+</button>
                </div>
              </div>
              <p className="font-body text-xs text-muted-foreground mt-2 flex items-center gap-1.5">
                <Factory size={14} className="text-accent" /> Roasted fresh in our own factory after you order.
              </p>
            </div>
          </div>

          {/* ---- Section 2: Order request ---- */}
          <section id="order" className="max-w-3xl mx-auto mb-24 scroll-mt-28">
            <OrderForm product={product} roast={roast} size={size} grind={grind} quantity={qty} />
          </section>

          {/* ---- Section 3: Brewing guide ---- */}
          <section className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-3">Complete Your Ritual</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Master the <span className="italic text-accent">Mountain.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-xl border p-8" style={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--accent) / 0.2)" }}>
                <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">Recommended Method</p>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-4">{brew.method}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{brew.reason}</p>
              </div>

              <div className="rounded-xl border p-8" style={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
                <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">The Science</p>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-4">Why This Pairing?</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                  {brewRoast === "light" && "Light roasts preserve the bean's origin character — its terroir. A pour-over lets water pass evenly, extracting bright acidity and floral aromatics without over-extracting."}
                  {brewRoast === "medium" && "Medium roasts balance origin character with roast development, giving a wide spectrum of flavours from fruity top notes to deep caramel body."}
                  {brewRoast === "dark" && "Dark roasts develop rich oils and deep body. Full immersion keeps those oils in the cup for a velvety mouthfeel."}
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Water: 93°C", "Ratio: 1:15", "Time: 3.5 min"].map((tip) => (
                    <span key={tip} className="px-3 py-1.5 rounded-full text-xs font-body text-accent border"
                      style={{ borderColor: "hsl(var(--accent) / 0.2)", backgroundColor: "hsl(var(--accent) / 0.05)" }}>
                      {tip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
