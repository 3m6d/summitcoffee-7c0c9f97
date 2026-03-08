import ProductCard from "./ProductCard";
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
  return (
    <section id="coffee" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Our Collection</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Single Origin. Peak Flavor.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
