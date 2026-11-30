import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BeanIcon } from "@/components/BeanLoader";

const NotFound = () => (
  <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#1A0F0A" }}>
    <Navbar />
    <main className="flex-1 flex items-center justify-center px-6 pt-28 pb-20">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6 opacity-80"><BeanIcon size={56} /></div>
        <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-3">404</p>
        <h1 className="font-display text-4xl font-bold text-foreground mb-4">This trail doesn't lead anywhere.</h1>
        <p className="font-body text-muted-foreground mb-8">The page you're looking for has moved or never existed.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="px-5 py-3 rounded-sm border font-body text-sm text-foreground hover:text-accent transition-colors" style={{ borderColor: "hsl(var(--border))" }}>Home</Link>
          <Link to="/shop" className="px-5 py-3 rounded-sm bg-accent text-accent-foreground font-body text-sm font-semibold">Shop coffee</Link>
          <Link to="/contact" className="px-5 py-3 rounded-sm border font-body text-sm text-foreground hover:text-accent transition-colors" style={{ borderColor: "hsl(var(--border))" }}>Contact</Link>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default NotFound;
