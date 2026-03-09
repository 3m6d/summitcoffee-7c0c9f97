import Navbar from "@/components/Navbar";
import ContactHub from "@/components/ContactHub";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A0F0A" }}>
      <Navbar />
      <div className="pt-20">
        <ContactHub />
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
