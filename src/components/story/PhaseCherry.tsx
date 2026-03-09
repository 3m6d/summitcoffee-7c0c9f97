import { useInView } from "@/hooks/use-scroll-progress";
import storyCherryPick from "@/assets/story-cherry-pick.jpg";

const PhaseCherry = () => {
  const [ref, inView] = useInView(0.25);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background with lens blur effect */}
      <div className="absolute inset-0">
        <img
          src={storyCherryPick}
          alt="Hand picking ripe coffee cherries"
          loading="lazy"
          className="w-full h-full object-cover transition-all duration-[1.5s]"
          style={{
            filter: inView ? "blur(0px) brightness(0.7)" : "blur(8px) brightness(0.4)",
            transform: inView ? "scale(1)" : "scale(1.1)",
          }}
        />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, hsl(24 30% 6% / 0.7) 0%, transparent 60%)" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32 ml-16 md:ml-24">
        <div className={`max-w-xl transition-all duration-1000 delay-200 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-6">
            Phase II — The Cherry
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-8">
            Hand-picked<br />
            <span className="italic" style={{ color: "hsl(var(--accent))" }}>with patience.</span>
          </h2>
          <p className="font-body text-lg md:text-xl text-foreground/70 leading-relaxed max-w-md">
            Only the ripest cherries make the Summit. Each one selected by hand at the peak of its sweetness by families who have farmed these hills for generations.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PhaseCherry;
