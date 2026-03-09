import Navbar from "@/components/Navbar";
import SwiperHero from "@/components/SwiperHero";
import ArabicaSection from "@/components/ArabicaSection";
import CoffeeFillMap from "@/components/CoffeeFillMap";
import ProductSection from "@/components/ProductSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <Navbar />
      {/* Fixed coffee-fill map background */}
      <CoffeeFillMap />
      {/* Content layers */}
      <div className="relative z-10">
        <SwiperHero />
        <ArabicaSection />
        <ProductSection />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
