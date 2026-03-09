import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Package } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import nepalSvg from "@/assets/nepal-districts.svg";
import { products, brewingRecommendations, type RoastLevel } from "@/data/products";

const roastOptions: { level: RoastLevel; label: string; color: string }[] = [
  { level: "light", label: "Light", color: "#C4A882" },
  { level: "medium", label: "Medium", color: "#8C6B50" },
  { level: "dark", label: "Dark", color: "#3D2517" },
];

/* Roast countdown */
const RoastCountdown = () => {
  const [hours, setHours] = useState(0);
  const [mins, setMins] = useState(0);
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const next = new Date(now);
      next.setHours(Math.ceil(now.getHours() / 6) * 6, 0, 0, 0);
      if (next <= now) next.setHours(next.getHours() + 6);
      const diff = next.getTime() - now.getTime();
      setHours(Math.floor(diff / 3600000));
      setMins(Math.floor((diff % 3600000) / 60000));
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="font-body text-xs text-accent">
      <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse mr-1.5 align-middle" />
      Next roast cycle in <strong>{hours}h {mins}m</strong>
    </span>
  );
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const [roast, setRoast] = useState<RoastLevel>(product?.defaultRoast || "medium");
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#1A0F0A" }}>
        <Navbar />
        <div className="text-center">
          <h1 className="font-display text-3xl text-foreground mb-4">Product not found</h1>
          <button onClick={() => navigate("/shop")} className="text-accent font-body underline">Back to Shop</button>
        </div>
      </div>
    );
  }

  const brew = brewingRecommendations[roast];

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A0F0A" }}>
      <Navbar />

      {/* Nepal map background */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
        <img src={nepalSvg} alt="" className="w-[65vw] max-w-2xl h-auto opacity-[0.04]"
          style={{ filter: "brightness(0.5) sepia(0.3)" }}
        />
      </div>

      <div className="relative z-10 pt-28 pb-24">
        <div className="container mx-auto px-6">

          {/* Back button */}
          <button onClick={() => navigate("/shop")}
            className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors font-body text-sm mb-10"
          >
            <ArrowLeft size={16} /> Back to Collection
          </button>

          {/* ---- Section 1: Core Product ---- */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto mb-24">
            {/* Image */}
            <div className="flex items-center justify-center rounded-xl p-12"
              style={{ backgroundColor: "hsl(var(--mocha))" }}
            >
              <img src={product.image} alt={product.name}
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
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="none" className="text-accent">
                    <path d="M6 1L11 11H1L6 1Z" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                  <span className="font-body text-sm text-accent font-medium">{product.altitude}</span>
                </div>
                <span className="text-muted-foreground/30 hidden sm:inline">·</span>
                <span className="font-body text-sm text-muted-foreground">{product.variety}</span>
                <span className="text-muted-foreground/30 hidden sm:inline">·</span>
                <span className="font-body text-sm text-muted-foreground">{product.process}</span>
              </div>

              <p className="font-body text-foreground/70 leading-relaxed mb-8">{product.description}</p>

              {/* Roast selector */}
              <div className="mb-6">
                <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3">Choose Your Peak</p>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {roastOptions.map((r) => (
                    <button
                      key={r.level}
                      onClick={() => setRoast(r.level)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-sm border transition-all duration-500"
                      style={{
                        borderColor: roast === r.level ? "hsl(var(--accent))" : "hsl(var(--border))",
                        backgroundColor: roast === r.level ? "hsl(var(--accent) / 0.1)" : "transparent",
                      }}
                    >
                      <span className="block w-4 h-4 rounded-full" style={{ backgroundColor: r.color }} />
                      <span className={`font-body text-sm ${roast === r.level ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                        {r.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tasting notes */}
              <div className="mb-8 p-4 rounded-lg border" style={{ borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card))" }}>
                <p className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">Tasting Notes</p>
                <p className="font-display text-lg text-foreground italic">{product.tastingNotes[roast]}</p>
              </div>

              {/* Price + Qty + Add to cart */}
              <div className="flex items-center gap-6 mb-4">
                <span className="font-display text-4xl font-bold text-accent">${product.price}</span>
                <div className="flex items-center border rounded-sm" style={{ borderColor: "hsl(var(--border))" }}>
                  <button onClick={() => setQty(Math.max(1, qty - 1))}
                    className="px-3 py-2 text-muted-foreground hover:text-foreground transition-colors font-body">−</button>
                  <span className="px-4 py-2 font-body text-foreground min-w-[3rem] text-center">{qty}</span>
                  <button onClick={() => setQty(qty + 1)}
                    className="px-3 py-2 text-muted-foreground hover:text-foreground transition-colors font-body">+</button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full py-4 rounded-sm font-body text-sm font-semibold tracking-wide transition-all duration-500 flex items-center justify-center gap-2 group relative overflow-hidden"
                style={{
                  backgroundColor: addedToCart ? "#3B7A3B" : "hsl(var(--accent))",
                  color: "hsl(var(--accent-foreground))",
                }}
              >
                {addedToCart ? (
                  <><Package size={16} /> Added to Cart!</>
                ) : (
                  <><ShoppingCart size={16} /> Add to Cart — ${product.price * qty}</>
                )}
                <span className="absolute inset-0 bg-foreground/10 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
              </button>

              <div className="mt-4">
                <RoastCountdown />
              </div>
            </div>
          </div>

          {/* ---- Section 2: Master the Mountain ---- */}
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-3">Complete Your Ritual</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Master the <span className="italic text-accent">Mountain.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Recommendation card */}
              <div className="rounded-xl border p-8"
                style={{
                  backgroundColor: "hsl(var(--card))",
                  borderColor: "hsl(var(--accent) / 0.2)",
                }}
              >
                <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">Recommended Method</p>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-4">{brew.method}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">{brew.reason}</p>
                <div className="p-4 rounded-lg" style={{ backgroundColor: "hsl(var(--mocha))" }}>
                  <p className="font-body text-xs text-muted-foreground mb-1">Our Pick</p>
                  <p className="font-display text-base font-semibold text-foreground">{brew.gear}</p>
                </div>
              </div>

              {/* Why this pairing */}
              <div className="rounded-xl border p-8"
                style={{
                  backgroundColor: "hsl(var(--card))",
                  borderColor: "hsl(var(--border))",
                }}
              >
                <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">The Science</p>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-4">Why This Pairing?</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                  {roast === "light" && "Light roasts preserve the bean's origin character — its terroir. A pour-over method lets water pass evenly, extracting bright acidity and floral aromatics without over-extracting."}
                  {roast === "medium" && "Medium roasts balance origin character with roast development. Full immersion methods like the AeroPress extract a wider spectrum of flavors, from fruity top notes to deep caramel body."}
                  {roast === "dark" && "Dark roasts develop rich oils and deep body. Full immersion in a French Press allows these oils to remain in the cup, creating that signature velvety mouthfeel with smoky undertones."}
                </p>
                <div className="flex gap-2">
                  {["Water: 93°C", "Ratio: 1:15", "Time: 3.5 min"].map((tip) => (
                    <span key={tip} className="px-3 py-1.5 rounded-full text-xs font-body text-accent border"
                      style={{ borderColor: "hsl(var(--accent) / 0.2)", backgroundColor: "hsl(var(--accent) / 0.05)" }}
                    >
                      {tip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
