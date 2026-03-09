import { useState, useEffect, useCallback } from "react";
import nepalMapImg from "@/assets/nepal-map.png";

const NepalOutline = () => (
  <svg
    viewBox="0 0 800 600"
    className="w-full max-w-lg md:max-w-xl lg:max-w-2xl h-auto"
    fill="none"
    stroke="hsl(var(--gold))"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Nepal country outline - simplified clean border, no text */}
    <path
      d="M120 320 L135 305 L148 290 L160 278 L175 265 L190 250 L210 238 L228 225 L245 215 L260 205 L278 192 L295 180 L310 170 L328 160 L345 148 L360 140 L378 135 L395 130 L412 128 L430 130 L448 135 L465 142 L480 150 L495 160 L510 172 L525 185 L538 195 L550 208 L560 220 L568 235 L575 250 L580 268 L582 285 L580 302 L575 318 L568 332 L558 345 L545 355 L530 362 L515 368 L498 372 L480 375 L462 376 L445 375 L428 372 L410 368 L392 362 L375 355 L358 348 L340 342 L322 338 L305 336 L288 338 L270 342 L252 348 L235 355 L218 360 L200 362 L182 358 L165 350 L150 340 L138 330 L120 320 Z"
      opacity="0.9"
    />
    {/* Inner mountain range detail lines */}
    <path
      d="M200 340 L225 310 L250 285 L280 268 L310 255 L340 248 L370 245 L400 248 L430 255 L460 268 L485 285 L505 305 L515 325"
      opacity="0.3"
      strokeWidth="1.5"
      strokeDasharray="6 4"
    />
    <path
      d="M240 325 L270 300 L305 282 L340 272 L375 268 L410 272 L445 282 L475 300 L498 320"
      opacity="0.2"
      strokeWidth="1"
      strokeDasharray="4 6"
    />
  </svg>
);

const slides = [
  {
    headline: "The Peak of Purity.",
    subline: "From the Summit to your Sanctuary.",
    description:
      "Direct-origin roasted coffee, grown at 1,600m and washed in glacial streams. Experience the soul of Nepal in every sip.",
    cta: "Shop the Origin",
    mapOnly: false,
  },
  {
    headline: "",
    subline: "",
    description: "",
    cta: "",
    mapOnly: true,
  },
  {
    headline: "Washed in Glacial Streams.",
    subline: "Purity you can taste.",
    description:
      "Every batch is washed in pristine Himalayan meltwater, delivering a crisp, clean finish unlike any other.",
    cta: "Explore the Process",
    mapOnly: false,
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, hsl(var(--gold) / 0.06) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      {slide.mapOnly ? (
        <div className="relative z-10 flex items-center justify-center animate-fade-up">
          <img
            src={nepalMapImg}
            alt="Nepal map outline"
            className="w-full max-w-2xl md:max-w-3xl lg:max-w-4xl h-auto"
          />
        </div>
      ) : (
        <div className="relative z-10 container mx-auto px-6 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          {/* Text side */}
          <div className="flex-1 text-center lg:text-left max-w-xl">
            <h1
              key={`h-${current}`}
              className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-4 animate-fade-up"
            >
              {slide.headline}
              <br />
              <span className="text-gold italic font-medium text-3xl md:text-5xl lg:text-6xl">
                {slide.subline}
              </span>
            </h1>
            <p
              key={`p-${current}`}
              className="font-body text-base md:text-lg text-muted-foreground max-w-md mx-auto lg:mx-0 mb-8 animate-fade-up"
              style={{ animationDelay: "0.15s" }}
            >
              {slide.description}
            </p>
            <button
              key={`b-${current}`}
              className="bg-accent text-accent-foreground px-8 py-4 rounded-sm font-body font-semibold text-base tracking-wide hover:opacity-90 transition-opacity animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              {slide.cta}
            </button>
          </div>

          {/* Nepal outline side */}
          <div className="flex-1 flex items-center justify-center">
            <NepalOutline />
          </div>
        </div>
      )}

      {/* Carousel indicators & arrows */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 z-10">
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="text-muted-foreground hover:text-gold transition-colors"
        >
          ←
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-accent w-6"
                  : "bg-muted-foreground/40 hover:bg-muted-foreground"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          aria-label="Next slide"
          className="text-muted-foreground hover:text-gold transition-colors"
        >
          →
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
