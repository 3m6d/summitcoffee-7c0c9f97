import { useState } from "react";
import { useNavigate } from "react-router-dom";

const OurJourneyBanner = () => {
  const navigate = useNavigate();
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => navigate("/story"), 200);
  };

  return (
    <section
      className="relative z-10 py-12 md:py-16 border-y"
      style={{
        backgroundColor: "hsl(var(--mocha) / 0.6)",
        borderColor: "hsl(var(--gold) / 0.15)",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <button onClick={handleClick} className="group w-full text-center block">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-2">
            Our Journey
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
            View your story from seed to the cup journey
          </h2>
          <span
            className={`inline-block mt-4 px-6 py-3 font-body text-sm border rounded-sm transition-all duration-200 ${
              clicked
                ? "bg-white text-[#3D2517] border-white"
                : "text-muted-foreground group-hover:text-accent border-[hsl(var(--gold)/0.3)]"
            }`}
          >
            Discover our story →
          </span>
        </button>
      </div>
    </section>
  );
};

export default OurJourneyBanner;
