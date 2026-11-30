import Navbar from "@/components/Navbar";
import SwiperHero from "@/components/SwiperHero";
import CoffeeFillMap from "@/components/CoffeeFillMap";
import OurJourneyBanner from "@/components/OurJourneyBanner";
import ProductSection from "@/components/ProductSection";
import RoastingSection from "@/components/RoastingSection";
import BrewGallery from "@/components/BrewGallery";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <Navbar />
      {/* Fixed coffee-fill map background */}
      <CoffeeFillMap />
      {/* Content layers */}
      <main className="relative z-10 flex flex-col">
        <SwiperHero />
        <OurJourneyBanner />
        <ProductSection />
        <BrewGallery />
        <RoastingSection />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
