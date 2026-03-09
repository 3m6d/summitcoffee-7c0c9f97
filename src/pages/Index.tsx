import Navbar from "@/components/Navbar";
import MapCarousel from "@/components/MapCarousel";
import OriginStory from "@/components/OriginStory";
import ProductSection from "@/components/ProductSection";
import ContactHub from "@/components/ContactHub";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <MapCarousel />
      <OriginStory />
      <ProductSection />
      <ContactHub />
      <Footer />
    </div>
  );
};

export default Index;
