import heroImage from "@/assets/hero-mountains.jpg";

const NepalMapSilhouette = () => (
  <svg viewBox="0 0 600 700" className="absolute inset-0 w-full h-full opacity-[0.06]" fill="currentColor">
    <path d="M120 200 L150 180 L180 160 L220 140 L260 120 L300 100 L340 90 L380 100 L420 120 L450 150 L470 180 L480 220 L470 260 L450 300 L430 340 L420 380 L430 420 L450 450 L440 480 L420 500 L380 520 L340 530 L300 540 L260 530 L220 510 L180 490 L150 460 L130 430 L120 390 L110 350 L105 310 L110 270 L115 230 Z" />
  </svg>
);

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Misty Himalayan mountains at dawn"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-espresso/70" />
      </div>

      {/* Nepal Map Silhouette */}
      <div className="absolute inset-0 flex items-center justify-center text-cream">
        <NepalMapSilhouette />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-cream leading-tight mb-6 animate-fade-up">
          The Peak of Purity.
          <br />
          <span className="text-gold italic font-medium">From the Summit to your Sanctuary.</span>
        </h1>
        <p className="font-body text-lg md:text-xl text-cream/70 max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Direct-origin roasted coffee, grown at 1,600m and washed in glacial streams.
          Experience the soul of Nepal in every sip.
        </p>
        <button
          className="bg-cream text-primary-foreground px-8 py-4 rounded-sm font-body font-semibold text-base tracking-wide hover:bg-gold hover:text-cream transition-all duration-300 animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          Shop the Origin
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-12 bg-gold/40" />
      </div>
    </section>
  );
};

export default HeroSection;
