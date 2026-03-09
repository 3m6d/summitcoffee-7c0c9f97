import ProductCard from "./ProductCard";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import coffeeBag1 from "@/assets/coffee-bag-1.png";
import coffeeBag2 from "@/assets/coffee-bag-2.png";
import coffeeBag3 from "@/assets/coffee-bag-3.png";

const products = [
  {
    name: "Nuwakot Reserve",
    origin: "Nuwakot, Nepal",
    altitude: "1,600m",
    roastLevel: 4,
    price: "$24",
    image: coffeeBag1,
  },
  {
    name: "Himalayan Morning",
    origin: "Sindhupalchok, Nepal",
    altitude: "1,500m",
    roastLevel: 2,
    price: "$22",
    image: coffeeBag2,
  },
  {
    name: "Summit Dark",
    origin: "Gorkha, Nepal",
    altitude: "1,700m",
    roastLevel: 5,
    price: "$26",
    image: coffeeBag3,
  },
];

const ProductSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="coffee" className="py-24 md:py-32">
      <div ref={ref} className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Our Collection</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Single Origin. Peak Flavor.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, i) => (
            <div
              key={product.name}
              className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
