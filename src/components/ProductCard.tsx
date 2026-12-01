import { PRICE_500G_NPR, PRICE_250G_NPR, formatNpr } from "@/data/products";

interface ProductCardProps {
  name: string;
  origin: string;
  altitude: string;
  price: string;
  image: string;
}

const ProductCard = ({ name, origin, altitude, price, image }: ProductCardProps) => {
  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden hover-mocha-transition cursor-pointer h-full flex flex-col">
      {/* Image */}
      <div className="relative bg-mocha p-8 flex items-center justify-center h-80 overflow-hidden">
        <img
          src={image}
          alt={`${name} – single-origin coffee from ${origin}`}
          loading="lazy"
          className="h-64 object-contain group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Details */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-xl font-semibold text-foreground mb-1">{name}</h3>
        <p className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mb-1">
          {origin}
        </p>
        <p className="font-body text-xs tracking-[0.1em] text-accent mb-5">
          Single-origin Arabica · {altitude}
        </p>

        <div className="flex items-center justify-between mb-1 mt-auto">
          <span className="font-display text-2xl font-bold text-accent">{price}</span>
          <span className="bg-accent text-accent-foreground px-4 py-2 rounded-sm font-body text-sm font-medium group-hover:opacity-90 transition-opacity">
            Order Now
          </span>
        </div>
        <p className="font-body text-xs text-muted-foreground mb-4">500 g {formatNpr(PRICE_500G_NPR)} · 250 g {formatNpr(PRICE_250G_NPR)}</p>

        {/* Roasted-to-order signature */}
        <div className="border-t border-border pt-3 flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-accent flex-shrink-0" aria-hidden="true">
            <path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.5 4.3 12.3l.7-4.1-3-2.9 4.2-.7L8 1z" fill="currentColor" />
          </svg>
          <span className="font-display text-xs italic text-muted-foreground tracking-wide">
            Roasted to order in our own factory
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
