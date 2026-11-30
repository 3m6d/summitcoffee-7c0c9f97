import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import { SITE } from "@/config/site";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import beansInHands from "@/assets/gallery/beans-in-hands.jpg";
import pourOver from "@/assets/gallery/pour-over-250g.jpg";
import icedWithBag from "@/assets/gallery/iced-coffee-with-bag.jpg";
import twoBags from "@/assets/gallery/two-bags-held.jpg";
import bagCloseup from "@/assets/gallery/bag-1kg-closeup.jpg";
import bagOnBeans from "@/assets/gallery/bag-on-beans.jpg";
import icedCoffee from "@/assets/gallery/iced-coffee.jpg";
import flatlay from "@/assets/gallery/bag-flatlay-camera.jpg";
import orchid from "@/assets/gallery/bag-1kg-orchid.jpg";

const photos = [
  { src: beansInHands, alt: "Freshly roasted Summit Arabica beans held in cupped hands", caption: "Roasted this week" },
  { src: pourOver, alt: "Pour-over brew beside a 250 g bag of Summit Nepali Coffee", caption: "Slow mornings, pour-over" },
  { src: bagCloseup, alt: "1 kg bag of Summit Nepali Coffee with beans spilling from a cup", caption: "The 1 kg bag" },
  { src: icedWithBag, alt: "Iced coffee next to a Summit coffee bag by a sunny window", caption: "Iced & bright" },
  { src: twoBags, alt: "Two bags of Summit Nepali Coffee held up against a cream wall", caption: "250 g and 500 g" },
  { src: bagOnBeans, alt: "Summit coffee bag lying on a bed of roasted beans", caption: "100% Arabica, organic" },
  { src: orchid, alt: "1 kg Summit bag on a table with a kettle and pink orchid", caption: "For home brewers" },
  { src: icedCoffee, alt: "Glass of iced coffee on a woven mat", caption: "Cold brew season" },
  { src: flatlay, alt: "Top-down shot of a Summit bag, beans and a vintage camcorder on wood", caption: "Kathmandu, Nepal" },
];

const BrewGallery = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  return (
    <section id="gallery" className="relative z-10 py-24 md:py-32" style={{ backgroundColor: "#1A0F0A" }}>
      <div ref={ref} className={`container mx-auto px-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="text-center mb-14">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">From Our Table</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Brewed in Nepal. <span className="italic text-accent">Shared everywhere.</span>
          </h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 max-w-6xl mx-auto [&>figure]:mb-4">
          {photos.map((p) => (
            <figure key={p.src} className="group relative overflow-hidden rounded-lg break-inside-avoid border" style={{ borderColor: "hsl(var(--gold) / 0.15)" }}>
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent font-body text-xs tracking-[0.2em] uppercase text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-12">
          <Link to="/shop" className="px-6 py-3 rounded-sm bg-accent text-accent-foreground font-body text-sm font-semibold hover:opacity-90 transition-opacity">
            Shop the collection
          </Link>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border font-body text-sm text-foreground hover:text-accent transition-colors" style={{ borderColor: "hsl(var(--accent) / 0.4)" }}>
            <Instagram size={16} /> Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default BrewGallery;
