import { useEffect, useState } from "react";
import nepalMap from "@/assets/nepal-map-outline.png";

const CoffeeFillMap = () => {
  const [fillProgress, setFillProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const progress = Math.min(scrolled / scrollHeight, 1);
      setFillProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none">
      <img
        src={nepalMap}
        alt=""
        className="w-[70vw] max-w-3xl h-auto"
        style={{
          opacity: 0.04 + fillProgress * 0.06,
          filter: `invert(1) brightness(0.6) sepia(1) hue-rotate(-10deg) saturate(0.5)`,
          transition: "opacity 0.3s ease-out",
        }}
      />
    </div>
  );
};

export default CoffeeFillMap;
