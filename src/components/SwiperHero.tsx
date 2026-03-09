import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Pagination } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import NepalMapSVG from "./NepalMapSVG";
import coffeeBag1 from "@/assets/coffee-bag-1.png";
import coffeeBag3 from "@/assets/coffee-bag-3.png";
import coffeeCup from "@/assets/coffee-cup.png";
import coffeeSack from "@/assets/coffee-sack.png";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

interface Slide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  cta: string;
  ctaLink: string;
  description: string;
}

const slides: Slide[] = [
  {
    id: "nuwakot",
    image: coffeeBag1,
    title: "Nuwakot Reserve",
    subtitle: "Dark Roast",
    cta: "Shop Now",
    ctaLink: "/shop",
    description:
      "Dark chocolate · Walnut · Brown sugar. A bold, full-bodied roast from the terraced hills of Nuwakot.",
  },
  {
    id: "summit",
    image: coffeeBag3,
    title: "Summit Dark",
    subtitle: "Dark Roast",
    cta: "Shop Now",
    ctaLink: "/shop",
    description:
      "Smoked cedar · Molasses · Black cherry. Our darkest roast, grown in the shadow of Manaslu.",
  },
  {
    id: "contact",
    image: coffeeSack,
    title: "Origin Direct",
    subtitle: "Green Bean",
    cta: "Contact Us",
    ctaLink: "/contact",
    description:
      "Direct-trade green beans from Nepali farmers. Glacial washed, sun-dried, export-ready.",
  },
];

const SwiperHero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mapDrawn, setMapDrawn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMapDrawn(true), 4500);
    return () => clearTimeout(timer);
  }, []);

  const currentSlide = slides[activeIndex];

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{ backgroundColor: "#1A0F0A" }}
    >
      {/* Nepal Map Background with Drawing Animation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <NepalMapSVG
          className="w-[80vw] max-w-4xl h-auto opacity-100"
          drawAnimation={!mapDrawn}
        />
      </div>

      {/* Ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, hsl(28 35% 48% / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 min-h-[80vh] -mt-16 lg:-mt-24">
          {/* Text Content — blur-to-clear effect */}
          <div className="flex-1 max-w-xl order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, filter: "blur(12px)", y: 20 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                exit={{ opacity: 0, filter: "blur(12px)", y: -20 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4">
                  {currentSlide.subtitle}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-6">
                  {currentSlide.title}
                </h1>
                <p className="font-body text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
                  {currentSlide.description}
                </p>
                <a
                  href={currentSlide.ctaLink}
                  className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-sm font-body text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity"
                >
                  {currentSlide.cta}
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Swiper Carousel — Product Images */}
          <div className="flex-1 max-w-md w-full order-1 lg:order-2">
            <Swiper
              modules={[EffectFade, Autoplay, Pagination]}
              effect="fade"
              autoplay={{ delay: 6000, disableOnInteraction: false }}
              pagination={{
                clickable: true,
                bulletClass: "swiper-bullet-custom",
                bulletActiveClass: "swiper-bullet-active-custom",
              }}
              loop
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              className="swiper-hero"
            >
              {slides.map((slide) => (
                <SwiperSlide key={slide.id}>
                  <div className="flex items-center justify-center h-[50vh] sm:h-[60vh]">
                    <motion.img
                      src={slide.image}
                      alt={slide.title}
                      className="max-h-[70%] w-auto object-contain drop-shadow-2xl"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      {/* Slide indicators — dots at bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`h-2 rounded-full transition-all duration-500 ${
              i === activeIndex
                ? "w-8 bg-accent"
                : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default SwiperHero;
