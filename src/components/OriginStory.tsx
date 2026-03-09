import { Mountain, Leaf, Droplets } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const stories = [
  {
    icon: Mountain,
    title: "The Elevation",
    description: "Grown at 1,500m+ in the mineral-rich soil of Nuwakot.",
  },
  {
    icon: Leaf,
    title: "The Source",
    description: "Direct-trade partnership with local Himalayan farming families.",
  },
  {
    icon: Droplets,
    title: "The Process",
    description: "Washed in pure glacial meltwater for a crisp, clean finish.",
  },
];

const OriginStory = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="origin" className="bg-cream py-24 md:py-32">
      <div ref={ref} className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Direct Origin</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
            From Soil to Soul
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {stories.map((item, i) => (
            <div
              key={item.title}
              className={`text-center p-8 group transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-gold/30 mb-6 group-hover:bg-gold/10 transition-colors">
                <item.icon className="w-7 h-7 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-primary-foreground mb-3">{item.title}</h3>
              <p className="font-body text-primary-foreground/60 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OriginStory;
