import { useState } from "react";
import { Menu, X } from "lucide-react";
import summitLogo from "@/assets/summit-logo.jpg";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Coffee" },
  { href: "/story", label: "Our Story" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <img src={summitLogo} alt="Summit Nepali Coffee" className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover" />
          <span className="font-display text-base sm:text-lg tracking-wider text-cream">SUMMIT</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-sm font-body tracking-wide text-cream/70 hover:text-accent transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="/shop" className="text-sm font-body tracking-wide text-cream/70 hover:text-accent transition-colors">
            Bring the Summit Home
          </a>
          <span className="text-cream/20">|</span>
          <a
            href="/contact"
            className="bg-accent text-accent-foreground px-5 py-2.5 rounded-sm text-sm font-body font-semibold tracking-wide hover:opacity-90 transition-opacity border border-accent/30"
            style={{
              background: "linear-gradient(135deg, hsl(28 35% 48%), hsl(28 40% 38%))",
              boxShadow: "0 4px 20px hsl(28 35% 48% / 0.3)",
            }}
          >
            Partner With Us
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-cream/70 hover:text-accent transition-colors p-1"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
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
                className="font-body text-sm tracking-wide text-cream/70 hover:text-accent transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <div className="border-t border-border pt-3 mt-1 flex flex-col gap-2">
              <a href="/shop" onClick={() => setMobileOpen(false)} className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground py-1">
                Bring the Summit Home
              </a>
              <a href="/contact" onClick={() => setMobileOpen(false)} className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground py-1">
                Partners in Craft
              </a>
              <a href="/contact" onClick={() => setMobileOpen(false)} className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground py-1">
                Origin Direct
              </a>
            </div>
            <a
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="bg-accent text-accent-foreground px-5 py-3 rounded-sm text-sm font-body font-semibold tracking-wide text-center hover:opacity-90 transition-opacity mt-2"
            >
              Partner With Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
