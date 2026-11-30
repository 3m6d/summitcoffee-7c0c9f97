import { Facebook, Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { SITE, whatsappLink } from "@/config/site";
import { Link, useLocation } from "react-router-dom";
import { FOOTER_NAV } from "@/config/nav";
import summitLogo from "@/assets/summit-logo.jpg";

const Footer = () => {
  const { pathname, search } = useLocation();
  return (
    <footer className="border-t py-16" style={{ backgroundColor: "#1A0F0A", borderColor: "hsl(var(--border))" }}>
      <div className="container mx-auto px-6">
        {/* Sophisticated callout */}
        <div className="text-center mb-16">
          <p className="font-display text-xl md:text-2xl italic text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            "Not just a supplier, but a neighbor. Based in Kathmandu, serving the world.
            <span className="text-accent"> Let's bring the Himalayas to your cup.</span>"
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={summitLogo} alt="Summit Nepali Coffee" className="h-12 w-12 rounded-full object-cover" />
              <div>
                <span className="font-display text-lg tracking-wider text-cream block">SUMMIT</span>
                <span className="font-body text-xs tracking-[0.15em] text-muted-foreground">NEPALI COFFEE</span>
              </div>
            </div>
            <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xs">
              Specialty Arabica from Kavre, Gorkha and Lamjung, roasted to order in our own factory on a 15 kg commercial roaster. Retail &amp; wholesale.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-sm tracking-wider text-cream mb-4">EXPLORE</h4>
            <nav aria-label="Footer" className="space-y-3">
              {FOOTER_NAV.map((item) => {
                const active = pathname + search === item.to;
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    onClick={() => { if (active) window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className={`block font-body text-sm transition-colors hover:text-gold ${active ? "text-gold" : "text-muted-foreground"}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm tracking-wider text-cream mb-4">CONTACT</h4>
            <div className="space-y-3 font-body text-sm text-muted-foreground">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-gold transition-colors"><Mail size={16} /> {SITE.email}</a>
              {SITE.phoneDisplay && (
                <a href={`tel:${SITE.phoneDisplay.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 hover:text-gold transition-colors"><Phone size={16} /> {SITE.phoneDisplay}</a>
              )}
              {SITE.whatsapp && (
                <a href={whatsappLink("Hello Summit Nepali Coffee, ")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors"><MessageCircle size={16} /> WhatsApp us</a>
              )}
              <p>{SITE.city}, {SITE.country}</p>
              <div className="flex items-center gap-4 mt-4">
                <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Summit Nepali Coffee on Facebook" className="text-muted-foreground hover:text-gold transition-colors">
                  <Facebook size={20} />
                </a>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Summit Nepali Coffee on Instagram" className="text-muted-foreground hover:text-gold transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: "hsl(var(--border))" }}>
          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} Summit Nepali Coffee. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border rounded-full flex items-center justify-center" style={{ borderColor: "hsl(var(--gold) / 0.3)" }}>
              <span className="text-[8px] text-gold font-bold">🇳🇵</span>
            </div>
            <span className="font-body text-xs text-muted-foreground tracking-wider">MADE IN NEPAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
