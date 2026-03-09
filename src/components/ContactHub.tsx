import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Coffee, Store, Leaf, X, Send, CheckCircle, Facebook, Instagram } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import nepalSvg from "@/assets/nepal-districts.svg";

type CardType = "retail" | "wholesale" | "green" | null;

interface ContactCard {
  id: CardType;
  icon: typeof Coffee;
  title: string;
  copy: string;
  action: string;
  hoverBg: string;
  hoverText: string;
  accentColor: string;
  borderColor: string;
}

const cards: ContactCard[] = [
  {
    id: "retail",
    icon: Coffee,
    title: "The Home Enthusiast",
    copy: "Questions about your brew? Whether you're a pour-over pro or an espresso beginner, we're here to help you hit the peak.",
    action: "Shop Now",
    hoverBg: "#1A0F0A",
    hoverText: "hsl(var(--foreground))",
    accentColor: "hsl(var(--accent))",
    borderColor: "hsl(28 35% 48% / 0.3)",
  },
  {
    id: "wholesale",
    icon: Store,
    title: "The Café Partner",
    copy: "Elevate your menu with the world's highest coffee. From custom blends to barista training, let's grow your café together.",
    action: "Request a Tasting Sample",
    hoverBg: "#F2E8DF",
    hoverText: "#1A0F0A",
    accentColor: "#8C6B50",
    borderColor: "#8C6B50",
  },
  {
    id: "green",
    icon: Leaf,
    title: "The Green Bean Buyer",
    copy: "Direct from the Himalayan hills. Traceable, high-altitude green coffee for roasteries worldwide. View our current lots and cupping scores.",
    action: "Download Stock Sheet",
    hoverBg: "#2A2E1F",
    hoverText: "#E8EDDA",
    accentColor: "#8B9B6B",
    borderColor: "#5B6344",
  },
];

/* ---------- Form fields per type ---------- */
const RetailFields = () => (
  <>
    <FormField label="Your Name" name="name" placeholder="Jane Doe" />
    <FormField label="Email" name="email" type="email" placeholder="you@example.com" />
    <FormField label="Your Brewing Method" name="method" placeholder="Pour-over, Espresso, French Press..." />
    <FormTextarea label="How can we help?" name="message" placeholder="Tell us about your coffee journey..." />
  </>
);

const WholesaleFields = () => (
  <>
    <FormField label="Café / Business Name" name="business" placeholder="Your café or restaurant" />
    <FormField label="Contact Name" name="name" placeholder="Full name" />
    <FormField label="Email" name="email" type="email" placeholder="business@email.com" />
    <FormField label="Estimated Monthly Volume (kg)" name="volume" placeholder="e.g. 50kg" />
    <FormField label="Equipment Needs" name="equipment" placeholder="Grinder, Espresso Machine, Training..." />
    <FormTextarea label="Tell us about your vision" name="message" placeholder="What's your café concept? How can Summit elevate your menu?" />
  </>
);

const GreenBeanFields = () => (
  <>
    <FormField label="Roastery / Company Name" name="company" placeholder="Your roastery" />
    <FormField label="Contact Name" name="name" placeholder="Full name" />
    <FormField label="Email" name="email" type="email" placeholder="sourcing@roastery.com" />
    <FormField label="Target Volume (60kg bags)" name="volume" placeholder="e.g. 20 bags" />
    <FormField label="Shipping Region" name="region" placeholder="Europe, North America, Asia..." />
    <div className="grid grid-cols-2 gap-4">
      <FormField label="Preferred Process" name="process" placeholder="Washed, Natural, Honey" />
      <FormField label="Sample Request" name="sample" placeholder="250g, 1kg" />
    </div>
    <FormTextarea label="Additional notes" name="message" placeholder="Cupping preferences, certifications needed, etc." />
  </>
);

/* ---------- Reusable form atoms ---------- */
const FormField = ({ label, name, type = "text", placeholder }: {
  label: string; name: string; type?: string; placeholder?: string;
}) => (
  <div>
    <label htmlFor={name} className="block font-body text-xs tracking-wider uppercase text-muted-foreground mb-2">
      {label}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      maxLength={255}
      className="w-full bg-transparent border rounded-sm px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
      style={{ borderColor: "hsl(var(--border))" }}
    />
  </div>
);

const FormTextarea = ({ label, name, placeholder }: {
  label: string; name: string; placeholder?: string;
}) => (
  <div>
    <label htmlFor={name} className="block font-body text-xs tracking-wider uppercase text-muted-foreground mb-2">
      {label}
    </label>
    <textarea
      id={name}
      name={name}
      rows={4}
      placeholder={placeholder}
      maxLength={1000}
      className="w-full bg-transparent border rounded-sm px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent transition-colors resize-none"
      style={{ borderColor: "hsl(var(--border))" }}
    />
  </div>
);

/* ---------- Main Component ---------- */
const ContactHub = () => {
  const [hoveredCard, setHoveredCard] = useState<CardType>(null);
  const [activeCard, setActiveCard] = useState<CardType>(null);
  const [sendState, setSendState] = useState<"idle" | "sending" | "sent">("idle");
  const navigate = useNavigate();
  const { ref, isVisible } = useScrollAnimation(0.1);

  const handleSend = () => {
    setSendState("sending");
    setTimeout(() => setSendState("sent"), 1500);
    setTimeout(() => {
      setSendState("idle");
      setActiveCard(null);
    }, 3500);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden" style={{ backgroundColor: "#1A0F0A" }}>
      {/* Background Nepal map with pulse */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative">
          <img
            src={nepalSvg}
            alt=""
            className="w-[60vw] max-w-2xl h-auto transition-all duration-700"
            style={{
              opacity: hoveredCard ? 0.08 : 0.04,
              filter: "brightness(0.5) sepia(0.3)",
            }}
          />
          {/* Pulse on map when card is active */}
          {activeCard && (
            <div className="absolute" style={{ left: "40%", top: "40%", transform: "translate(-50%, -50%)" }}>
              <span className="block w-4 h-4 rounded-full animate-ping" style={{ backgroundColor: cards.find(c => c.id === activeCard)?.accentColor || "hsl(var(--accent))", opacity: 0.6 }} />
              <span className="absolute top-0 left-0 block w-4 h-4 rounded-full" style={{ backgroundColor: cards.find(c => c.id === activeCard)?.accentColor || "hsl(var(--accent))" }} />
            </div>
          )}
        </div>
      </div>

      <div ref={ref} className="relative z-10 container mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">Partnership Hub</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Three Paths to the <span className="italic text-accent">Summit.</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto mb-6">
            Whether you brew at home, run a café, or source green beans—we have a path for you.
          </p>
          <div className="flex items-center justify-center gap-5">
            <a href="https://www.facebook.com/summitnepalicoffee/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors">
              <Facebook size={22} />
            </a>
            <a href="https://www.instagram.com/summitnepalicoffee/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors">
              <Instagram size={22} />
            </a>
          </div>
        </div>

        {/* Three cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {cards.map((card, i) => {
            const isHovered = hoveredCard === card.id;
            return (
              <div
                key={card.id}
                className={`relative rounded-lg border p-8 cursor-pointer transition-all duration-700 ease-out group ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{
                  transitionDelay: `${(i + 1) * 150}ms`,
                  backgroundColor: isHovered ? card.hoverBg : "hsl(var(--card))",
                  borderColor: isHovered ? card.borderColor : "hsl(var(--border))",
                  color: isHovered ? card.hoverText : "hsl(var(--foreground))",
                  transform: isHovered ? "translateY(-4px)" : undefined,
                  boxShadow: isHovered ? `0 20px 40px -12px ${card.accentColor}33` : "none",
                }}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => card.id === "retail" ? navigate("/shop") : setActiveCard(card.id)}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-full border flex items-center justify-center mb-6 transition-colors duration-500"
                  style={{ borderColor: isHovered ? card.accentColor : "hsl(var(--border))" }}
                >
                  <card.icon
                    size={24}
                    strokeWidth={1.5}
                    style={{ color: isHovered ? card.accentColor : "hsl(var(--muted-foreground))" }}
                    className="transition-colors duration-500"
                  />
                </div>

                <h3 className="font-display text-xl font-semibold mb-3 transition-colors duration-500">
                  {card.title}
                </h3>
                <p className="font-body text-sm leading-relaxed mb-8 transition-colors duration-500"
                  style={{ opacity: 0.7 }}
                >
                  {card.copy}
                </p>

                {/* CTA button */}
                <button
                  className="w-full py-3 rounded-sm font-body text-sm font-semibold tracking-wide transition-all duration-500 border"
                  style={{
                    borderColor: card.accentColor,
                    color: isHovered ? (card.id === "wholesale" ? "#1A0F0A" : card.hoverText) : "hsl(var(--foreground))",
                    backgroundColor: isHovered ? card.accentColor : "transparent",
                  }}
                >
                  {card.action}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ---- Modal ---- */}
      {activeCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setActiveCard(null); }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-up" style={{ animationDuration: "0.3s" }} />

          {/* Modal content */}
          <div
            className="relative z-10 w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-xl border p-8 animate-fade-up"
            style={{
              animationDuration: "0.4s",
              backgroundColor: "hsl(var(--card))",
              borderColor: cards.find(c => c.id === activeCard)?.borderColor || "hsl(var(--border))",
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setActiveCard(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={20} />
            </button>

            {/* Modal header */}
            <div className="mb-8">
              <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">
                {activeCard === "retail" && "Home Enthusiast"}
                {activeCard === "wholesale" && "Café Partnership"}
                {activeCard === "green" && "Green Bean Sourcing"}
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                {activeCard === "retail" && "Let's perfect your brew."}
                {activeCard === "wholesale" && "Elevate your menu."}
                {activeCard === "green" && "Source the Summit."}
              </h3>
            </div>

            {/* Form */}
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="space-y-5">
              {activeCard === "retail" && <RetailFields />}
              {activeCard === "wholesale" && <WholesaleFields />}
              {activeCard === "green" && <GreenBeanFields />}

              {/* Send button with animation */}
              <button
                type="submit"
                disabled={sendState !== "idle"}
                className="w-full py-4 rounded-sm font-body text-sm font-semibold tracking-wide transition-all duration-500 flex items-center justify-center gap-2 group overflow-hidden relative"
                style={{
                  backgroundColor: sendState === "sent" ? "#3B7A3B" : "hsl(var(--accent))",
                  color: "hsl(var(--accent-foreground))",
                }}
              >
                {sendState === "idle" && (
                  <>
                    <span>Send Message</span>
                    <Send size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </>
                )}
                {sendState === "sending" && (
                  <span className="flex items-center gap-2">
                    <Send size={16} className="animate-bounce" />
                    Sending...
                  </span>
                )}
                {sendState === "sent" && (
                  <span className="flex items-center gap-2">
                    <CheckCircle size={16} />
                    Message Sent!
                  </span>
                )}

                {/* Liquid fill hover effect */}
                <span className="absolute inset-0 bg-foreground/10 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactHub;
