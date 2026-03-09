import { useState } from "react";
import { Menu, X } from "lucide-react";
import summitLogo from "@/assets/summit-logo.jpg";

const navLinks = [
  { href: "/#origin", label: "Our Origin" },
  { href: "/shop", label: "Coffee" },
  { href: "/story", label: "Our Story" },
  { href: "/#contact", label: "Contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo — links to home */}
        <a href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <img src={summitLogo} alt="Summit Nepali Coffee" className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover" />
          <span className="font-display text-base sm:text-lg tracking-wider text-cream">SUMMIT</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-sm font-body tracking-wide text-cream/70 hover:text-gold transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Shop Now CTA */}
          <a href="/#coffee" className="hidden sm:inline-block bg-gold text-cream px-4 sm:px-5 py-2 rounded-sm text-sm font-body font-medium tracking-wide hover:opacity-90 transition-opacity">
            Shop Now
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-cream/70 hover:text-gold transition-colors p-1"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t animate-fade-up" style={{ borderColor: "hsl(var(--gold) / 0.1)", backgroundColor: "hsl(var(--espresso) / 0.95)", backdropFilter: "blur(20px)" }}>
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-body text-sm tracking-wide text-cream/70 hover:text-gold transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <a href="/#coffee" onClick={() => setMobileOpen(false)}
              className="bg-gold text-cream px-5 py-3 rounded-sm text-sm font-body font-medium tracking-wide text-center hover:opacity-90 transition-opacity mt-1"
            >
              Shop Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
