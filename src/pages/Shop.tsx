import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Factory, Flame, Store } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import nepalSvg from "@/assets/nepal-districts.svg";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products, PRICE_PER_KG_NPR, PRICE_500G_NPR, PRICE_250G_NPR, formatNpr, type RoastLevel } from "@/data/products";

const roastOptions: { level: RoastLevel; label: string }[] = [
  { level: "light", label: "Light" },
  { level: "medium", label: "Medium" },
  { level: "dark", label: "Dark" },
];

const RoastSelector = ({
  selected,
  onChange,
}: {
  selected: RoastLevel;
  onChange: (r: RoastLevel) => void;
}) => (
  <div className="flex items-center gap-3">
    <span className="font-body text-xs tracking-wider uppercase text-muted-foreground mr-1">Choose Your Peak</span>
    {roastOptions.map((r) => (
      <button
        key={r.level}
        onClick={(e) => { e.stopPropagation(); onChange(r.level); }}
        className="group relative flex items-center gap-1.5"
        title={r.label}
      >
        <span
          className="block w-5 h-5 rounded-full border-2 transition-all duration-500"
          style={{
            borderColor: selected === r.level ? "hsl(var(--accent))" : "hsl(var(--muted))",
            backgroundColor:
              r.level === "light"
                ? selected === r.level ? "#C4A882" : "#C4A88244"
                : r.level === "medium"
                ? selected === r.level ? "#8C6B50" : "#8C6B5044"
                : selected === r.level ? "#3D2517" : "#3D251744",
            boxShadow: selected === r.level ? "0 0 8px hsl(var(--accent) / 0.4)" : "none",
          }}
        />
        <span className={`font-body text-xs transition-colors duration-300 ${selected === r.level ? "text-foreground" : "text-muted-foreground"}`}>
          {r.label}
        </span>
      </button>
    ))}
  </div>
);

const Shop = () => {
  const [roasts, setRoasts] = useState<Record<string, RoastLevel>>(
    Object.fromEntries(products.map((p) => [p.id, p.defaultRoast]))
  );
  const { ref, isVisible } = useScrollAnimation(0.05);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A0F0A" }}>
      <Navbar />

      {/* Nepal map scroll background */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
        <img src={nepalSvg} alt="" className="w-[70vw] max-w-3xl h-auto opacity-[0.04]"
          style={{ filter: "brightness(0.5) sepia(0.3)" }}
        />
      </div>

      <div className="relative z-10 pt-28 pb-24">
        <div ref={ref} className="container mx-auto px-6">
          {/* Header */}
          <div className={`text-center mb-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">The Collection</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
              The Tailored <span className="italic text-accent">Brew.</span>
            </h1>
            <p className="font-body text-muted-foreground max-w-lg mx-auto mb-6">
              Single-origin Arabica from Kavre, Gorkha and Lamjung — roasted to order in our own factory.
            </p>
            <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-5 py-2.5 rounded-full border font-body text-xs text-accent"
              style={{ borderColor: "hsl(var(--accent) / 0.2)", backgroundColor: "hsl(var(--accent) / 0.05)" }}>
              <span><strong>{formatNpr(PRICE_PER_KG_NPR)}</strong> per kg</span>
              <span aria-hidden="true">·</span>
              <span>500 g <strong>{formatNpr(PRICE_500G_NPR)}</strong></span>
              <span aria-hidden="true">·</span>
              <span>250 g <strong>{formatNpr(PRICE_250G_NPR)}</strong></span>
              <span aria-hidden="true">·</span>
              <span>Retail &amp; wholesale</span>
            </div>
          </div>

          {/* Staggered product grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mt-16">
            {products.map((product, i) => {
              const roast = roasts[product.id];
              const isHoveredDark = roast === "dark";
              return (
                <div
                  key={product.id}
                  className={`group rounded-lg border overflow-hidden cursor-pointer transition-all duration-700 hover:-translate-y-1 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
                  style={{
                    transitionDelay: `${(i + 1) * 200}ms`,
                    backgroundColor: "hsl(var(--card))",
                    borderColor: "hsl(var(--border))",
                  }}
                  onClick={() => navigate(`/shop/${product.id}`)}
                >
                  {/* Image area */}
                  <div className="relative p-8 flex items-center justify-center h-72 overflow-hidden"
                    style={{ backgroundColor: "hsl(var(--mocha))" }}
                  >
                    <img
                      src={product.image}
                      alt={`${product.name} – coffee from ${product.origin}`}
                      className="h-56 object-contain group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Altitude badge */}
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-sm backdrop-blur-sm"
                      style={{ backgroundColor: "hsl(var(--espresso) / 0.8)", border: "1px solid hsl(var(--gold) / 0.2)" }}
                    >
                      <div className="flex items-center gap-1.5">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-accent">
                          <path d="M6 1L11 11H1L6 1Z" stroke="currentColor" strokeWidth="1.2" />
                        </svg>
                        <span className="font-body text-xs font-medium text-accent">{product.altitude}</span>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-6">
                    <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-1">{product.origin}</p>
                    <h2 className={`font-display text-xl font-semibold mb-3 transition-colors duration-500 ${isHoveredDark ? "text-cream" : "text-foreground"}`}>
                      {product.name}
                    </h2>

                    {/* Roast selector */}
                    <div className="mb-4">
                      <RoastSelector selected={roast} onChange={(r) => setRoasts((prev) => ({ ...prev, [product.id]: r }))} />
                    </div>

                    {/* Tasting notes */}
                    <p className="font-body text-sm text-muted-foreground mb-5 leading-relaxed">
                      {product.tastingNotes[roast]}
                    </p>

                    {/* Price + CTA */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-display text-2xl font-bold text-accent">{formatNpr(PRICE_PER_KG_NPR)}</span>
                        <span className="font-body text-xs text-muted-foreground"> / kg</span>
                        <span className="block font-body text-xs text-muted-foreground mt-1">500 g {formatNpr(PRICE_500G_NPR)} · 250 g {formatNpr(PRICE_250G_NPR)}</span>
                      </div>
                      <Link
                        to={`/shop/${product.id}#order`}
                        className="bg-accent text-accent-foreground px-5 py-2.5 rounded-sm font-body text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Order Now
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Factory / custom roast / wholesale */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-16">
            {[
              { icon: Factory, title: "Our own roasting factory", text: "Every order is roasted fresh on our 15 kg commercial roaster — not sitting on a shelf." },
              { icon: Flame, title: "Custom roast profiles", text: "Our roaster has 12+ years of experience. Tell us your brew method and target flavour; we'll build a profile for you." },
              { icon: Store, title: "Wholesale for cafés", text: "1 kg, 500 g and 250 g bags for cafés, hotels, offices and resellers. Ask us for wholesale pricing." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-lg border p-6" style={{ borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card))" }}>
                <Icon size={22} className="text-accent mb-3" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/contact" className="inline-block px-6 py-3 rounded-sm border font-body text-sm text-foreground hover:text-accent transition-colors"
              style={{ borderColor: "hsl(var(--accent) / 0.4)" }}>
              Wholesale &amp; custom roasting enquiries →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Shop;
