import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { products, PRICE_PER_KG_NPR, formatNpr } from "@/data/products";
import summitProduct from "@/assets/summit-product-hd.webp";

const ProductSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const navigate = useNavigate();

  return (
    <section id="coffee" className="relative z-10 py-24 md:py-32 bg-background">
      <div ref={ref} className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">Our Collection</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Direct Origin, Coffee Flavour.
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto mt-4">
            Three Nepali origins — Kavre, Gorkha and Lamjung — each roasted to order. Available for retail and wholesale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, i) => (
            <div
              key={product.id}
              className={`cursor-pointer transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
              onClick={() => navigate(`/shop/${product.id}`)}
            >
              <ProductCard
                name={product.name}
                origin={product.origin}
                altitude={product.altitude}
                price={`${formatNpr(PRICE_PER_KG_NPR)} / kg`}
                image={summitProduct}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
