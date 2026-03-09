import { useInView } from "@/hooks/use-scroll-progress";
import coffeeBag1 from "@/assets/coffee-bag-1.png";
import nepalSvg from "@/assets/nepal-districts.svg";

const PhaseSummit = () => {
  const [ref, inView] = useInView(0.3);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#1A0F0A" }}
    >
      {/* Fully lit Nepal map background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src={nepalSvg}
          alt=""
          className="w-[75vw] max-w-3xl h-auto transition-all duration-[2s] ease-out"
          style={{
            opacity: inView ? 0.2 : 0.03,
            filter: inView ? "brightness(1) sepia(0.1)" : "brightness(0.3) sepia(0.5)",
          }}
        />
      </div>

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none transition-opacity duration-[2s]"
        style={{
          opacity: inView ? 1 : 0,
          background: "radial-gradient(circle at center, hsl(28 35% 48% / 0.12) 0%, transparent 50%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-32">
        <p className={`font-body text-sm tracking-[0.3em] uppercase text-accent mb-8 transition-all duration-700 ${inView ? "opacity-100" : "opacity-0"}`}>
          Phase V — The Summit
        </p>

        {/* Coffee bag falling in */}
        <div className={`mb-12 transition-all duration-[1.5s] ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-20"}`}>
          <img
            src={coffeeBag1}
            alt="Summit Nepali Coffee bag"
            className="h-64 md:h-80 object-contain drop-shadow-2xl"
            style={{
              filter: inView ? "drop-shadow(0 20px 40px hsl(28 35% 48% / 0.3))" : "none",
            }}
          />
        </div>

        <h2 className={`font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6 transition-all duration-1000 delay-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          The <span className="italic text-accent">Summit.</span>
        </h2>
        <p className={`font-body text-lg text-muted-foreground max-w-lg leading-relaxed mb-12 transition-all duration-1000 delay-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          From a cherry at 1,600m to the cup in your hands. Every sip carries the weight of the mountains, the patience of the hands, and the purity of glacial waters.
        </p>

        {/* CTA */}
        <div className={`transition-all duration-1000 delay-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <a
            href="/#coffee"
            className="group relative inline-block bg-accent text-accent-foreground px-10 py-5 rounded-sm font-body text-base font-semibold tracking-wide overflow-hidden"
          >
            <span className="relative z-10">Shop the Batch</span>
            {/* Liquid fill hover */}
            <span className="absolute inset-0 bg-foreground/10 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PhaseSummit;
