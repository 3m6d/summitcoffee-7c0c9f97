interface ProductCardProps {
  name: string;
  origin: string;
  altitude: string;
  roastLevel: number; // 1-5
  price: string;
  image: string;
}

const ProductCard = ({ name, origin, altitude, roastLevel, price, image }: ProductCardProps) => {
  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden hover-mocha-transition cursor-pointer">
      {/* Image */}
      <div className="relative bg-mocha p-8 flex items-center justify-center h-80 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-64 object-contain group-hover:scale-105 transition-transform duration-500"
        />
        {/* Altitude Badge */}
        <div className="absolute top-4 right-4 bg-espresso/80 backdrop-blur-sm border border-gold/20 rounded-sm px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-gold">
              <path d="M6 1L11 11H1L6 1Z" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
            <span className="font-body text-xs font-medium text-gold">{altitude}</span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="p-6">
        <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">{origin}</p>
        <h3 className="font-display text-xl font-semibold text-foreground mb-4">{name}</h3>

        {/* Roast Level */}
        <div className="mb-4">
          <p className="font-body text-xs text-muted-foreground mb-2">Roast Level</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  level <= roastLevel ? "bg-gold" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-display text-2xl font-bold text-gold">{price}</span>
          <button className="bg-gold text-cream px-4 py-2 rounded-sm font-body text-sm font-medium hover:opacity-90 transition-opacity">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
