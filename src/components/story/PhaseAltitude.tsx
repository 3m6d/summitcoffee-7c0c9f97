import { useInView } from "@/hooks/use-scroll-progress";
import storyMountains from "@/assets/story-mountains.jpg";

const PhaseAltitude = () => {
  const [ref, inView] = useInView(0.2);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax mountain background */}
      <div className="absolute inset-0">
        <img
          src={storyMountains}
          alt="Misty Himalayan mountain range"
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[2s]"
          style={{ transform: inView ? "scale(1.05)" : "scale(1.15)" }}
        />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, hsl(24 30% 6% / 0.6), hsl(24 30% 6% / 0.85))" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32 ml-16 md:ml-24">
        <div className={`max-w-xl transition-all duration-1000 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-6">
            Phase I — The Altitude
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-8">
            Born in<br />
            <span className="italic" style={{ color: "hsl(var(--accent))" }}>the clouds.</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-foreground/70 leading-relaxed max-w-md">
            At 1,600m, the air is thinner, and the coffee grows slower. Each bean develops a deeper complexity—a richness that only altitude can forge.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PhaseAltitude;
