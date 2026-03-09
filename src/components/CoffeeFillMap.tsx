import { useEffect, useState } from "react";
import NepalMapSVG from "./NepalMapSVG";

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
      <NepalMapSVG
        className="w-[70vw] max-w-3xl h-auto"
        fillProgress={fillProgress}
        drawAnimation={false}
      />
    </div>
  );
};

export default CoffeeFillMap;
