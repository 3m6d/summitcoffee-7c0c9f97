import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import arabicaBeans from "@/assets/arabica-beans.jpg";

const ArabicaSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section className="relative py-24 md:py-36 overflow-hidden" style={{ backgroundColor: "#1A0F0A" }}>
      {/* Glacial Flow Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{
            background:
              "linear-gradient(135deg, transparent 0%, hsl(200 30% 70% / 0.03) 25%, transparent 50%, hsl(200 30% 70% / 0.04) 75%, transparent 100%)",
            backgroundSize: "400% 400%",
          }}
        />
        {/* Flowing water ripple layers */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0"
            animate={{
              x: ["-10%", "10%", "-10%"],
              opacity: [0.02, 0.05, 0.02],
            }}
            transition={{
              duration: 12 + i * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 2,
            }}
            style={{
              background: `radial-gradient(ellipse ${60 + i * 20}% ${30 + i * 10}% at ${30 + i * 20}% ${50}%, hsl(195 40% 65% / 0.06) 0%, transparent 70%)`,
            }}
          />
        ))}
      </div>

      <div ref={ref} className="relative z-10 container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-16 md:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <p className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4">
            Quality Uncompromised
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6">
            The Arabica Standard
          </h2>
          <p className="font-body text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From raw green bean to perfectly roasted — every step honors the
            glacial waters and Himalayan soil that make our Arabica extraordinary.
          </p>
        </div>

        {/* Image + Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          {/* Macro Bean Image */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative rounded-lg overflow-hidden">
              <img
                src={arabicaBeans}
                alt="Raw green coffee bean and roasted coffee bean macro comparison"
                className="w-full h-auto object-cover"
              />
              {/* Overlay labels */}
              <div className="absolute bottom-0 inset-x-0 flex">
                <div className="flex-1 bg-background/80 backdrop-blur-sm px-4 py-3 text-center border-r border-border/30">
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-accent">
                    Raw Green
                  </p>
                </div>
                <div className="flex-1 bg-background/80 backdrop-blur-sm px-4 py-3 text-center">
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-accent">
                    Roasted
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Process Details */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Glacial Washed",
                  desc: "Cherries are washed in pristine glacial meltwater from the Himalayas, removing impurities while preserving the bean's natural sweetness.",
                },
                {
                  step: "02",
                  title: "Sun-Dried at Altitude",
                  desc: "Laid on raised beds at 1,500–1,700m elevation, beans dry slowly in the cool mountain air for complex flavor development.",
                },
                {
                  step: "03",
                  title: "Hand-Sorted & Graded",
                  desc: "Every bean is hand-inspected by experienced farmers. Only the finest make it into a Summit bag.",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-5">
                  <span className="font-display text-3xl font-bold text-accent/30 leading-none mt-1">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Creamy container accent */}
            <div
              className="mt-10 rounded-sm px-6 py-5"
              style={{ backgroundColor: "#F2E8DF" }}
            >
              <p
                className="font-display text-lg font-semibold mb-1"
                style={{ color: "#1A0F0A" }}
              >
                100% Arabica · Zero Compromise
              </p>
              <p className="font-body text-sm" style={{ color: "#1A0F0A", opacity: 0.7 }}>
                Grown above 1,500 meters in the Nepali Himalayas where only the
                finest Arabica thrives.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArabicaSection;
