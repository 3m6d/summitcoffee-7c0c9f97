import summitLogo from "@/assets/summit-logo.jpg";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={summitLogo} alt="Summit Nepali Coffee" className="h-10 w-10 rounded-full object-cover" />
          <span className="font-display text-lg tracking-wider text-cream">SUMMIT</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#origin" className="text-sm font-body tracking-wide text-cream/70 hover:text-gold transition-colors">Our Origin</a>
          <a href="/shop" className="text-sm font-body tracking-wide text-cream/70 hover:text-gold transition-colors">Coffee</a>
          <a href="/story" className="text-sm font-body tracking-wide text-cream/70 hover:text-gold transition-colors">Our Story</a>
          <a href="#contact" className="text-sm font-body tracking-wide text-cream/70 hover:text-gold transition-colors">Contact</a>
        </div>
        <a href="/#coffee" className="bg-gold text-cream px-5 py-2 rounded-sm text-sm font-body font-medium tracking-wide hover:opacity-90 transition-opacity">
          Shop Now
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
