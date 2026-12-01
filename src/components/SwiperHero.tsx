import { useState, useEffect, useCallback } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Pagination } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import summitProduct from "@/assets/summit-product-hd.webp";
import nepalMapImg from "@/assets/nepal-map-outline.png";
import heroMountains from "@/assets/hero-mountains.jpg";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import type SwiperType from "swiper";

type RoastLevel = "light" | "medium" | "dark";

const roastColors: Record<RoastLevel, { bg: string; accent: string; label: string }> = {
  light: { bg: "hsl(35 45% 85%)", accent: "hsl(35 50% 70%)", label: "Floral Light" },
  medium: { bg: "hsl(28 40% 55%)", accent: "hsl(28 35% 48%)", label: "Balanced Medium" },
  dark: { bg: "hsl(24 30% 12%)", accent: "hsl(24 25% 25%)", label: "Bold Dark" },
};

const SwiperHero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedRoast, setSelectedRoast] = useState<RoastLevel>("medium");
  const [mapGlow, setMapGlow] = useState(false);
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const navigate = useNavigate();

  // Pulse map glow on slide change
  useEffect(() => {
    setMapGlow(true);
    const timer = setTimeout(() => setMapGlow(false), 1200);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  const containerVariants = {
    initial: {},
    animate: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
    exit: {},
  };

  const itemVariants = {
    initial: { opacity: 0, filter: "blur(10px)", y: 24 },
    animate: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, filter: "blur(10px)", y: -16, transition: { duration: 0.3 } },
  };

  const goToSlide = useCallback((index: number) => {
    if (swiperInstance) {
      swiperInstance.slideToLoop(index);
    }
  }, [swiperInstance]);

  return (
    <section
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "#1A0F0A" }}
    >
      {/* Mountain Background */}
      <div className="absolute inset-0">
        <img
          src={heroMountains}
          alt=""
          className="w-full h-full object-cover"
          style={{ opacity: 0.35 }}
        />
        {/* Dark overlay gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, #1A0F0A 0%, #1A0F0A 10%, transparent 50%, #1A0F0A 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, #1A0F0A 0%, transparent 40%, transparent 60%, #1A0F0A 100%)",
          }}
        />
      </div>

      {/* Nepal Map Silhouette — subtle behind content */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.img
          src={nepalMapImg}
          alt=""
          className="w-[60vw] max-w-3xl h-auto"
          animate={{
            filter: mapGlow
              ? "invert(1) brightness(0.6) sepia(1) hue-rotate(-10deg) saturate(0.5) drop-shadow(0 0 80px hsl(30 40% 92% / 0.2))"
              : "invert(1) brightness(0.6) sepia(1) hue-rotate(-10deg) saturate(0.5) drop-shadow(0 0 0px transparent)",
          }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{ opacity: 0.06 }}
        />
      </div>

      {/* Ambient mountain mist */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 60%, hsl(200 20% 80% / 0.04) 0%, transparent 70%)",
        }}
      />

      {/* Slide 2 roast tint overlay */}
      <AnimatePresence>
        {activeIndex === 1 && (
          <motion.div
            className="absolute inset-0 pointer-events-none z-[1]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              background: `radial-gradient(ellipse 60% 50% at 50% 50%, ${roastColors[selectedRoast].bg}15 0%, transparent 70%)`,
            }}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 min-h-screen flex items-center pt-20 pb-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8 w-full">
          {/* Text Content */}
          <div className="flex-1 max-w-xl order-2 lg:order-1 lg:ml-32 lg:pl-10">
            <AnimatePresence mode="wait">
              {/* Slide 1: Retail Peak */}
              {activeIndex === 0 && (
                <motion.div
                  key="slide-0"
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <motion.p
                    variants={itemVariants}
                    className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4"
                  >
                    The Retail Peak
                  </motion.p>
                  <motion.h1
                    variants={itemVariants}
                    className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-6"
                  >
                    Elevation in Every Sip.
                  </motion.h1>
                  <motion.p
                    variants={itemVariants}
                    className="font-body text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md"
                  >
                    Experience the peak of Himalayan coffee. Hand-picked,
                    small-batch, and delivered from the summit to your sanctuary.
                  </motion.p>
                  <motion.button
                    variants={itemVariants}
                    onClick={() => navigate("/shop")}
                    className="hero-ghost-btn"
                  >
                    <span>SHOP THE COLLECTION</span>
                  </motion.button>
                </motion.div>
              )}

              {/* Slide 2: Arabica Standard */}
              {activeIndex === 1 && (
                <motion.div
                  key="slide-1"
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <motion.p
                    variants={itemVariants}
                    className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4"
                  >
                    The Arabica Standard
                  </motion.p>
                  <motion.h1
                    variants={itemVariants}
                    className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-6"
                  >
                    100% Himalayan Arabica.
                  </motion.h1>
                  <motion.p
                    variants={itemVariants}
                    className="font-body text-base sm:text-lg text-muted-foreground leading-relaxed mb-6 max-w-md"
                  >
                    Utmost care from cherry to cup. Choose the roast that fits
                    your ritual: Floral Light, Balanced Medium, or Bold Dark.
                  </motion.p>

                  {/* Roast Slider */}
                  <motion.div variants={itemVariants} className="mb-8 max-w-sm">
                    <div className="flex items-center gap-2 mb-3">
                      {(["light", "medium", "dark"] as RoastLevel[]).map(
                        (roast) => (
                          <button
                            key={roast}
                            onClick={() => setSelectedRoast(roast)}
                            className={`flex-1 py-2.5 px-3 rounded-sm font-body text-xs tracking-wider uppercase transition-all duration-500 border ${
                              selectedRoast === roast
                                ? "border-accent bg-accent/20 text-foreground"
                                : "border-border/40 text-muted-foreground hover:border-accent/50"
                            }`}
                          >
                            {roast}
                          </button>
                        )
                      )}
                    </div>
                    <motion.p
                      key={selectedRoast}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-body text-sm text-accent italic"
                    >
                      {roastColors[selectedRoast].label}
                    </motion.p>
                  </motion.div>

                  <motion.button
                    variants={itemVariants}
                    onClick={() => navigate("/shop")}
                    className="hero-ghost-btn"
                  >
                    <span>EXPLORE ROASTS</span>
                  </motion.button>
                </motion.div>
              )}

              {/* Slide 3: Our Story */}
              {activeIndex === 2 && (
                <motion.div
                  key="slide-2"
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <motion.p
                    variants={itemVariants}
                    className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4"
                  >
                    The Journey
                  </motion.p>
                  <motion.h1
                    variants={itemVariants}
                    className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-6"
                  >
                    From Summit to Cup.
                  </motion.h1>
                  <motion.p
                    variants={itemVariants}
                    className="font-body text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md"
                  >
                    Discover how our beans travel from the high-altitude farms
                    of Nepal through glacial washes and artisan roasting to
                    create something extraordinary.
                  </motion.p>
                  <motion.button
                    variants={itemVariants}
                    onClick={() => navigate("/story")}
                    className="hero-ghost-btn"
                  >
                    <span>DISCOVER OUR STORY</span>
                  </motion.button>
                </motion.div>
              )}

              {/* Slide 4: The Source / Wholesale */}
              {activeIndex === 3 && (
                <motion.div
                  key="slide-3"
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <motion.p
                    variants={itemVariants}
                    className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4"
                  >
                    The Source
                  </motion.p>
                  <motion.h1
                    variants={itemVariants}
                    className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-6"
                  >
                    Direct Origin. Raw Potential.
                  </motion.h1>
                  <motion.div
                    variants={itemVariants}
                    className="rounded-sm p-4 mb-8 max-w-md border border-border/30"
                    style={{
                      background: "hsl(var(--deep-mocha) / 0.8)",
                    }}
                  >
                    <p className="font-body text-base sm:text-lg text-muted-foreground leading-relaxed">
                      Wholesale roasted coffee and green beans for cafés,
                      hotels and roasteries — plus custom roast profiles from
                      our own 15 kg roaster. Traceable and purely Nepali.
                    </p>
                  </motion.div>
                  <motion.button
                    variants={itemVariants}
                    onClick={() => navigate("/contact")}
                    className="hero-ghost-btn"
                  >
                    <span>CONTACT FOR WHOLESALE</span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Swiper Carousel — Product Images */}
          <div className="flex-1 w-full max-w-md lg:max-w-lg order-1 lg:order-2 overflow-hidden lg:ml-8">
            <Swiper
              modules={[EffectFade, Autoplay, Pagination]}
              effect="fade"
              autoplay={{ delay: 7000, disableOnInteraction: false }}
              loop
              onSwiper={setSwiperInstance}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              className="swiper-hero w-full"
            >
              {/* Slide 1: Product */}
              <SwiperSlide>
                <div
                  className="flex items-center justify-center min-h-[45vh] sm:min-h-[50vh] h-full cursor-pointer p-4 sm:p-6"
                  onClick={() => navigate("/shop")}
                >
                  <motion.img
                    src={summitProduct}
                    alt="Summit Nepali Coffee – 100% Arabica Organic"
                    className="max-h-[70%] min-h-[200px] w-auto object-contain"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{
                      filter: "drop-shadow(0 20px 40px hsl(28 35% 48% / 0.3))",
                    }}
                  />
                </div>
              </SwiperSlide>

              {/* Slide 2: Product with roast tint */}
              <SwiperSlide>
                <div
                  className="flex items-center justify-center min-h-[45vh] sm:min-h-[50vh] h-full cursor-pointer p-4 sm:p-6"
                  onClick={() => navigate("/shop")}
                >
                  <motion.img
                    src={summitProduct}
                    alt="Summit Nepali Coffee – Himalayan Arabica roast selection"
                    className="max-h-[70%] min-h-[200px] w-auto object-contain"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{
                      filter: `drop-shadow(0 20px 50px ${roastColors[selectedRoast].accent}40)`,
                    }}
                  />
                </div>
              </SwiperSlide>

              {/* Slide 3: Product — Our Story */}
              <SwiperSlide>
                <div
                  className="flex items-center justify-center min-h-[45vh] sm:min-h-[50vh] h-full cursor-pointer p-4 sm:p-6"
                  onClick={() => navigate("/story")}
                >
                  <motion.img
                    src={summitProduct}
                    alt="Summit Coffee – From Summit to Cup"
                    className="max-h-[70%] min-h-[200px] w-auto object-contain"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{
                      filter: "drop-shadow(0 20px 40px hsl(28 35% 48% / 0.3))",
                    }}
                  />
                </div>
              </SwiperSlide>

              {/* Slide 4: Wholesale — Product */}
              <SwiperSlide>
                <div
                  className="flex items-center justify-center min-h-[45vh] sm:min-h-[50vh] h-full cursor-pointer p-4 sm:p-6"
                  onClick={() => navigate("/contact")}
                >
                  <motion.img
                    src={summitProduct}
                    alt="Summit Coffee – green bean wholesale"
                    className="max-h-[70%] min-h-[200px] w-auto object-contain"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{
                      filter: "drop-shadow(0 20px 40px hsl(24 20% 30% / 0.3))",
                    }}
                  />
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {[0, 1, 2, 3].map((i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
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
