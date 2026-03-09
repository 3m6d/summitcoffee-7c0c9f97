import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import AltitudeMeter from "@/components/story/AltitudeMeter";
import NepalMapBackground from "@/components/story/NepalMapBackground";
import PhaseAltitude from "@/components/story/PhaseAltitude";
import PhaseCherry from "@/components/story/PhaseCherry";
import PhaseGlacialWash from "@/components/story/PhaseGlacialWash";
import PhaseRoast from "@/components/story/PhaseRoast";
import PhaseSummit from "@/components/story/PhaseSummit";
import ContactHub from "@/components/ContactHub";
import Footer from "@/components/Footer";

const OurStory = () => {
  const [globalProgress, setGlobalProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setGlobalProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A0F0A" }}>
      <Navbar />
      <NepalMapBackground fillProgress={globalProgress} />
      <AltitudeMeter progress={Math.min(1, globalProgress * 5)} />

      <PhaseAltitude />
      <PhaseCherry />
      <PhaseGlacialWash />
      <PhaseRoast />
      <PhaseSummit />
      <ContactHub />
      <Footer />
    </div>
  );
};

export default OurStory;
