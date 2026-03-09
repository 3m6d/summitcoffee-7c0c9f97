interface ProductCardProps {
  name: string;
  price: string;
  image: string;
}

const ProductCard = ({ name, price, image }: ProductCardProps) => {
  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden hover-mocha-transition cursor-pointer">
      {/* Image */}
      <div className="relative bg-mocha p-8 flex items-center justify-center h-80 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-64 object-contain group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Details */}
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-foreground mb-1">{name}</h3>
        <p className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mb-1">
          Single-Origin Himalayan Arabica
        </p>
        <p className="font-body text-xs tracking-[0.1em] text-accent mb-5">
          Glacial Washed &amp; Sun-Dried
        </p>

        <div className="flex items-center justify-between mb-4">
          <span className="font-display text-2xl font-bold text-accent">{price}</span>
          <button className="bg-accent text-accent-foreground px-4 py-2 rounded-sm font-body text-sm font-medium hover:opacity-90 transition-opacity">
            Add to Cart
          </button>
        </div>

        {/* Quality Guaranteed signature */}
        <div className="border-t border-border pt-3 flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-accent flex-shrink-0">
            <path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.5 4.3 12.3l.7-4.1-3-2.9 4.2-.7L8 1z" fill="currentColor" />
          </svg>
          <span className="font-display text-xs italic text-muted-foreground tracking-wide">
            Quality Guaranteed
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
