import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import nepalSvg from "@/assets/nepal-districts.svg";
import coffeeBag1 from "@/assets/coffee-bag-1.png";
import coffeeBag2 from "@/assets/coffee-bag-2.png";
import coffeeBag3 from "@/assets/coffee-bag-3.png";

interface Product {
  name: string;
  region: string;
  altitude: string;
  roastLevel: number;
  price: string;
  image: string;
  tastingNotes: string;
  description: string;
  // Map marker position as percentage of the SVG container
  markerX: number;
  markerY: number;
}

const products: Product[] = [
  {
    name: "Nuwakot Reserve",
    region: "Nuwakot",
    altitude: "1,600m",
    roastLevel: 4,
    price: "$24",
    image: coffeeBag1,
    tastingNotes: "Dark chocolate · Walnut · Brown sugar",
    description: "A bold, full-bodied roast from the terraced hills of Nuwakot, sun-dried and hand-sorted.",
    markerX: 42,
    markerY: 38,
  },
  {
    name: "Himalayan Morning",
    region: "Sindhupalchok",
    altitude: "1,500m",
    roastLevel: 2,
    price: "$22",
    image: coffeeBag2,
    tastingNotes: "Honey · Citrus blossom · Jasmine",
    description: "A bright, delicate light roast washed in glacial streams at the foot of the Langtang range.",
    markerX: 48,
    markerY: 32,
  },
  {
    name: "Summit Dark",
    region: "Gorkha",
    altitude: "1,700m",
    roastLevel: 5,
    price: "$26",
    image: coffeeBag3,
    tastingNotes: "Smoked cedar · Molasses · Black cherry",
    description: "Our darkest roast, grown in the shadow of Manaslu. Intense, smoky, and unforgettable.",
    markerX: 35,
    markerY: 42,
  },
];

const LocationMarker = ({ active, x, y, label }: { active: boolean; x: number; y: number; label: string }) => (
  <motion.div
    className="absolute z-20 flex flex-col items-center pointer-events-none"
    style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
    initial={false}
  >
    {/* Pulse ring */}
    <AnimatePresence>
      {active && (
        <motion.div
          className="absolute rounded-full"
          style={{ border: "2px solid hsl(var(--gold))" }}
          initial={{ width: 12, height: 12, opacity: 0.8 }}
          animate={{ width: 48, height: 48, opacity: 0 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        />
      )}
    </AnimatePresence>

    {/* Dot */}
    <motion.div
      className="rounded-full"
      animate={{
        width: active ? 14 : 6,
        height: active ? 14 : 6,
        backgroundColor: active ? "hsl(28 35% 48%)" : "hsl(28 35% 48% / 0.35)",
        boxShadow: active ? "0 0 20px hsl(28 35% 48% / 0.6)" : "none",
      }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    />

    {/* Label */}
    <AnimatePresence>
      {active && (
        <motion.span
          className="absolute top-6 whitespace-nowrap font-display text-sm font-semibold tracking-wide"
          style={{ color: "hsl(var(--gold))" }}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.4 }}
        >
          {label}
        </motion.span>
      )}
    </AnimatePresence>
  </motion.div>
);

const RoastMeter = ({ level }: { level: number }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((i) => (
      <div
        key={i}
        className={`h-1 w-5 rounded-full transition-colors duration-500 ${
          i <= level ? "bg-accent" : "bg-muted"
        }`}
      />
    ))}
  </div>
);

const MapCarousel = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((c) => (c + 1) % products.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + products.length) % products.length), []);

  useEffect(() => {
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [next]);

  const product = products[current];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{ backgroundColor: "#1A0F0A" }}
    >
      {/* Ambient glow behind map */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background: "radial-gradient(ellipse 60% 50% at 45% 45%, hsl(28 35% 48% / 0.08) 0%, transparent 70%)",
        }}
      />

      {/* Nepal map centerpiece */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-[85vw] max-w-4xl aspect-[1149/768]">
          <motion.img
            src={nepalSvg}
            alt="Nepal district map"
            className="w-full h-full object-contain"
            style={{ filter: "brightness(0.5) sepia(0.3)" }}
            animate={{ scale: [1, 1.01, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* District markers */}
          {products.map((p, i) => (
            <LocationMarker
              key={p.region}
              active={i === current}
              x={p.markerX}
              y={p.markerY}
              label={p.region}
            />
          ))}
        </div>
      </div>

      {/* Product card */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 flex items-end sm:items-center justify-center lg:justify-end min-h-[80vh] pb-20 sm:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="w-full max-w-sm sm:max-w-md rounded-2xl border p-5 sm:p-8 flex flex-col gap-4 sm:gap-6"
            style={{
              background: "hsl(27 42% 92% / 0.06)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              borderColor: "hsl(28 35% 48% / 0.2)",
            }}
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -40, scale: 0.97 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Region label */}
            <div>
              <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-1">
                Origin District
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
                {product.region}
              </h2>
            </div>

            {/* Product image */}
            <div className="flex items-center gap-4 sm:gap-6">
              <motion.img
                src={product.image}
                alt={product.name}
                className="h-36 object-contain drop-shadow-2xl"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              />
              <div className="flex-1">
                <h3 className="font-display text-xl font-semibold text-foreground mb-1">{product.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-accent">
                    <path d="M6 1L11 11H1L6 1Z" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                  <span className="font-body text-xs font-medium text-accent">{product.altitude}</span>
                </div>
                <RoastMeter level={product.roastLevel} />
              </div>
            </div>

            {/* Tasting notes */}
            <div>
              <p className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                Tasting Notes
              </p>
              <p className="font-body text-sm text-foreground/80 leading-relaxed">{product.tastingNotes}</p>
            </div>

            {/* Description */}
            <p className="font-body text-sm text-muted-foreground leading-relaxed">{product.description}</p>

            {/* Price + CTA */}
            <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: "hsl(28 35% 48% / 0.15)" }}>
              <span className="font-display text-3xl font-bold text-accent">{product.price}</span>
              <button className="bg-accent text-accent-foreground px-6 py-3 rounded-sm font-body text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity">
                Add to Cart
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20">
        <button onClick={prev} aria-label="Previous" className="text-muted-foreground hover:text-accent transition-colors text-lg">
          ←
        </button>
        <div className="flex gap-2">
          {products.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === current ? "w-8 bg-accent" : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground"
              }`}
              aria-label={`Go to product ${i + 1}`}
            />
          ))}
        </div>
        <button onClick={next} aria-label="Next" className="text-muted-foreground hover:text-accent transition-colors text-lg">
          →
        </button>
      </div>
    </section>
  );
};

export default MapCarousel;
