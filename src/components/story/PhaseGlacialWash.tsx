import { useInView } from "@/hooks/use-scroll-progress";
import storyGlacialWash from "@/assets/story-glacial-wash.jpg";

const PhaseGlacialWash = () => {
  const [ref, inView] = useInView(0.25);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden transition-colors duration-[2s]"
      style={{
        backgroundColor: inView ? "#F2E8DF" : "#1A0F0A",
      }}
    >
      {/* Water background */}
      <div className="absolute inset-0">
        <img
          src={storyGlacialWash}
          alt="Crystal clear glacial meltwater"
          loading="lazy"
          className="w-full h-full object-cover transition-all duration-[2s]"
          style={{
            opacity: inView ? 0.3 : 0.1,
            filter: inView ? "brightness(1.1) saturate(0.7)" : "brightness(0.4)",
          }}
        />
      </div>

      {/* Content — text flips to dark on creamy background */}
      <div className="relative z-10 container mx-auto px-6 py-32 flex justify-end">
        <div className={`max-w-xl text-right transition-all duration-1000 delay-200 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <p className="font-body text-sm tracking-[0.3em] uppercase mb-6 transition-colors duration-[2s]"
            style={{ color: inView ? "#8C6B50" : "hsl(var(--accent))" }}
          >
            Phase III — The Glacial Wash
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 transition-colors duration-[2s]"
            style={{ color: inView ? "#1A0F0A" : "hsl(var(--foreground))" }}
          >
            Washed by<br />
            <span className="italic" style={{ color: "#8C6B50" }}>the Heavens.</span>
          </h2>
          <p className="font-body text-lg md:text-xl leading-relaxed max-w-md ml-auto transition-colors duration-[2s]"
            style={{ color: inView ? "rgba(26,15,10,0.65)" : "hsl(var(--foreground) / 0.7)" }}
          >
            We use pure glacial meltwater to ensure a crisp, unparalleled clarity in every cup. No chemicals. No shortcuts. Just the Himalayas.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PhaseGlacialWash;
