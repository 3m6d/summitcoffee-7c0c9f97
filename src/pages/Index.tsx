import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import OriginStory from "@/components/OriginStory";
import ProductSection from "@/components/ProductSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <OriginStory />
      <ProductSection />
      <Footer />
    </div>
  );
};

export default Index;
