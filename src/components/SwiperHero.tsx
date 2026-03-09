import { useState, useEffect, useCallback } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Pagination } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import NepalMapSVG from "./NepalMapSVG";
import coffeeBag1 from "@/assets/coffee-bag-1.png";
import coffeeSack from "@/assets/coffee-sack.png";
import arabicaBeans from "@/assets/arabica-beans.jpg";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

type RoastLevel = "light" | "medium" | "dark";

const roastColors: Record<RoastLevel, { bg: string; accent: string; label: string }> = {
  light: { bg: "hsl(35 45% 85%)", accent: "hsl(35 50% 70%)", label: "Floral Light" },
  medium: { bg: "hsl(28 40% 55%)", accent: "hsl(28 35% 48%)", label: "Balanced Medium" },
  dark: { bg: "hsl(24 30% 12%)", accent: "hsl(24 25% 25%)", label: "Bold Dark" },
};

const SwiperHero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mapDrawn, setMapDrawn] = useState(false);
  const [selectedRoast, setSelectedRoast] = useState<RoastLevel>("medium");
  const [mapGlow, setMapGlow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setMapDrawn(true), 4500);
    return () => clearTimeout(timer);
  }, []);

  // Pulse map glow on slide change
  useEffect(() => {
    setMapGlow(true);
    const timer = setTimeout(() => setMapGlow(false), 1200);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  const handleSlideAction = useCallback(
    (index: number) => {
      if (index === 0) navigate("/shop");
      else if (index === 1) navigate("/shop");
      else if (index === 2) navigate("/contact");
    },
    [navigate]
  );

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

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{ backgroundColor: "#1A0F0A" }}
    >
      {/* Nepal Map Background — fixed anchor with glow pulse */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            filter: mapGlow
              ? "drop-shadow(0 0 60px hsl(30 40% 92% / 0.25))"
              : "drop-shadow(0 0 0px transparent)",
          }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <NepalMapSVG
            className="w-[80vw] max-w-4xl h-auto opacity-100"
            drawAnimation={!mapDrawn}
          />
        </motion.div>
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

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 min-h-[80vh] -mt-16 lg:-mt-24">
          {/* Text Content — staggered fade-in */}
          <div className="flex-1 max-w-xl order-2 lg:order-1">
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
                    SHOP THE COLLECTION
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
                    EXPLORE ROASTS
                  </motion.button>
                </motion.div>
              )}

              {/* Slide 3: The Source */}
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
                    className="rounded-sm p-4 mb-8 max-w-md"
                    style={{
                      background:
                        "linear-gradient(135deg, hsl(24 20% 12% / 0.8), hsl(30 15% 10% / 0.6))",
                      border: "1px solid hsl(30 15% 20% / 0.4)",
                    }}
                  >
                    <p className="font-body text-base sm:text-lg text-muted-foreground leading-relaxed">
                      Supplying roasteries and cafes with high-altitude,
                      glacial-washed green beans. Traceable, sustainable, and
                      purely Nepali.
                    </p>
                  </motion.div>
                  <motion.button
                    variants={itemVariants}
                    onClick={() => navigate("/contact")}
                    className="hero-ghost-btn"
                  >
                    CONTACT FOR WHOLESALE
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Swiper Carousel — Product Images */}
          <div className="flex-1 max-w-md w-full order-1 lg:order-2">
            <Swiper
              modules={[EffectFade, Autoplay, Pagination]}
              effect="fade"
              autoplay={{ delay: 7000, disableOnInteraction: false }}
              pagination={{
                clickable: true,
                bulletClass: "swiper-bullet-custom",
                bulletActiveClass: "swiper-bullet-active-custom",
              }}
              loop
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              className="swiper-hero"
            >
              {/* Slide 1: Coffee Bag */}
              <SwiperSlide>
                <div
                  className="flex items-center justify-center h-[50vh] sm:h-[60vh] cursor-pointer"
                  onClick={() => navigate("/shop")}
                >
                  <motion.img
                    src={coffeeBag1}
                    alt="Summit Nepali Coffee bag – premium dark roast"
                    className="max-h-[70%] w-auto object-contain"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{
                      filter:
                        "drop-shadow(0 20px 40px hsl(28 35% 48% / 0.3))",
                    }}
                  />
                </div>
              </SwiperSlide>

              {/* Slide 2: Arabica Beans */}
              <SwiperSlide>
                <div className="flex items-center justify-center h-[50vh] sm:h-[60vh]">
                  <div className="relative">
                    {/* Bean animation — color shift */}
                    <motion.div
                      className="absolute inset-0 rounded-full pointer-events-none"
                      animate={{
                        background: `radial-gradient(circle at 50% 50%, ${roastColors[selectedRoast].accent}30, transparent 70%)`,
                      }}
                      transition={{ duration: 0.8 }}
                    />
                    <motion.img
                      src={arabicaBeans}
                      alt="Himalayan Arabica coffee beans – three roast levels"
                      className="max-h-[55%] w-auto object-contain rounded-lg"
                      style={{
                        maxHeight: "55vh",
                        filter:
                          "drop-shadow(0 20px 40px hsl(28 35% 48% / 0.25))",
                      }}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </SwiperSlide>

              {/* Slide 3: Burlap Sack */}
              <SwiperSlide>
                <div
                  className="flex items-center justify-center h-[50vh] sm:h-[60vh] cursor-pointer"
                  onClick={() => navigate("/contact")}
                >
                  <motion.img
                    src={coffeeSack}
                    alt="Summit Coffee burlap sack – green bean wholesale"
                    className="max-h-[70%] w-auto object-contain"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{
                      filter:
                        "drop-shadow(0 20px 40px hsl(24 20% 30% / 0.3))",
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
        {[0, 1, 2].map((i) => (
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
