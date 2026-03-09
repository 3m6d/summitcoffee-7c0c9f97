import { useInView } from "@/hooks/use-scroll-progress";
import storyRoastedBean from "@/assets/story-roasted-bean.png";

const tastingNotes = [
  { label: "Chocolate", x: 20, y: 25, delay: 0 },
  { label: "Walnut", x: 72, y: 20, delay: 0.3 },
  { label: "Smoke", x: 15, y: 65, delay: 0.6 },
  { label: "Brown Sugar", x: 75, y: 70, delay: 0.9 },
  { label: "Cedar", x: 55, y: 85, delay: 1.2 },
];

const PhaseRoast = () => {
  const [ref, inView] = useInView(0.3);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#1A0F0A" }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at center, hsl(28 35% 48% / 0.08) 0%, transparent 60%)",
        }}
      />

      {/* Content container */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-32">
        <p className={`font-body text-sm tracking-[0.3em] uppercase text-accent mb-8 transition-all duration-700 ${inView ? "opacity-100" : "opacity-0"}`}>
          Phase IV — The Transformation
        </p>

        {/* Bean container with floating notes */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 mb-12">
          {/* Roasted bean */}
          <img
            src={storyRoastedBean}
            alt="Roasted coffee bean"
            className={`w-full h-full object-contain transition-all duration-[2s] ease-out ${inView ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
            style={{
              filter: inView
                ? "drop-shadow(0 0 40px hsl(28 35% 48% / 0.4)) hue-rotate(0deg)"
                : "drop-shadow(0 0 0px transparent) hue-rotate(60deg) saturate(1.5)",
              animation: inView ? "bean-rotate 12s ease-in-out infinite" : "none",
            }}
          />

          {/* Floating tasting notes */}
          {tastingNotes.map((note) => (
            <span
              key={note.label}
              className={`absolute font-body text-xs md:text-sm tracking-wider text-accent/80 pointer-events-none transition-all ease-out`}
              style={{
                left: `${note.x}%`,
                top: `${note.y}%`,
                transitionDuration: "1.2s",
                transitionDelay: `${note.delay + 0.5}s`,
                opacity: inView ? 0.7 : 0,
                transform: inView ? "translateY(0)" : "translateY(16px)",
                animation: inView ? `float-note 4s ease-in-out ${note.delay}s infinite alternate` : "none",
              }}
            >
              {note.label}
            </span>
          ))}
        </div>

        <h2 className={`font-display text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6 transition-all duration-1000 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          The <span className="italic text-accent">Transformation.</span>
        </h2>
        <p className={`font-body text-lg text-muted-foreground max-w-md leading-relaxed transition-all duration-1000 delay-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          Heat, time, and craft. A green cherry becomes a rich, oily masterpiece of flavor. Chocolate. Nut. Smoke. The soul of the Himalayas, roasted to perfection.
        </p>
      </div>
    </section>
  );
};

export default PhaseRoast;
