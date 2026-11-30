import { Link } from "react-router-dom";
import { Factory, Flame, Mountain, Store } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const stats = [
  { value: "15 kg", label: "Commercial roaster in our own factory" },
  { value: "12+ yrs", label: "Experience of our head roaster" },
  { value: "3", label: "Origins: Kavre · Gorkha · Lamjung" },
  { value: "1,200–1,600", label: "Metres above sea level" },
];

const features = [
  {
    icon: Factory,
    title: "Roasted in our own factory",
    text: "No middlemen. Your coffee is roasted to order on our 15 kg commercial drum roaster, then packed and sent fresh.",
  },
  {
    icon: Flame,
    title: "Custom roast profiles",
    text: "Our skilled roaster has been at the drum for more than 12 years. Tell us your brew method and flavour goals — we'll build a profile that's yours.",
  },
  {
    icon: Mountain,
    title: "Three Himalayan origins",
    text: "Kavre at 1,200 masl, Gorkha at 1,400 masl and Lamjung at up to 1,600 masl — each with its own character in the cup.",
  },
  {
    icon: Store,
    title: "Retail & wholesale",
    text: "1 kg bags at Rs 3,200, with 500 g and 250 g also available for homes, cafés, hotels and resellers.",
  },
];

const RoastingSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <section id="roastery" className="relative z-10 py-24 md:py-32" style={{ backgroundColor: "hsl(var(--mocha) / 0.35)" }}>
      <div ref={ref} className={`container mx-auto px-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="text-center mb-14">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">The Roastery</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Roasted by hand. <span className="italic text-accent">Tailored to you.</span>
          </h2>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-14">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg border p-5 text-center" style={{ borderColor: "hsl(var(--gold) / 0.2)", backgroundColor: "hsl(var(--card))" }}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-display text-3xl md:text-4xl font-bold text-accent">{s.value}</span>
                <span className="block font-body text-xs text-muted-foreground mt-1">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 rounded-lg border p-6" style={{ borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card))" }}>
              <Icon size={24} className="text-accent shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">{title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-12">
          <Link to="/shop" className="px-6 py-3 rounded-sm bg-accent text-accent-foreground font-body text-sm font-semibold hover:opacity-90 transition-opacity">
            Order coffee
          </Link>
          <Link to="/contact" className="px-6 py-3 rounded-sm border font-body text-sm text-foreground hover:text-accent transition-colors" style={{ borderColor: "hsl(var(--accent) / 0.4)" }}>
            Ask about custom roasting
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RoastingSection;
