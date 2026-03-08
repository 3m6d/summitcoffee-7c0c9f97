import summitLogo from "@/assets/summit-logo.jpg";

const Footer = () => {
  return (
    <footer id="contact" className="bg-espresso border-t border-border py-16">
      <div className="container mx-auto px-6">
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
              Direct-origin specialty coffee from the highlands of Nepal. Every cup supports local farming families.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-sm tracking-wider text-cream mb-4">EXPLORE</h4>
            <div className="space-y-3">
              {["Our Origin", "Coffee Collection", "Our Story", "Wholesale"].map((link) => (
                <a key={link} href="#" className="block font-body text-sm text-muted-foreground hover:text-gold transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact + Nepal Map */}
          <div className="relative">
            <h4 className="font-display text-sm tracking-wider text-cream mb-4">CONTACT</h4>
            <div className="space-y-3 font-body text-sm text-muted-foreground">
              <p>info@summitnepali.coffee</p>
              <p>Kathmandu, Nepal</p>
            </div>

            {/* Nepal silhouette */}
            <svg viewBox="0 0 200 240" className="absolute -right-4 -bottom-4 w-32 opacity-[0.06]" fill="currentColor">
              <path d="M40 70 L55 60 L70 50 L90 42 L110 35 L130 30 L150 35 L165 50 L172 70 L168 90 L158 110 L148 130 L145 150 L150 170 L158 185 L152 198 L140 208 L120 215 L100 218 L80 213 L60 203 L48 188 L40 170 L36 150 L34 125 L35 100 Z" />
            </svg>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-muted-foreground">
            © 2026 Summit Nepali Coffee. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border border-gold/30 rounded-full flex items-center justify-center">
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
