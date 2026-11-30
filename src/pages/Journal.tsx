import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { articles, formatArticleDate as formatDate } from "@/data/articles";
import { ARTICLE_IMAGES } from "@/lib/articleImages";

const Journal = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <header className="text-center mb-16 max-w-2xl mx-auto">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">The Journal</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Notes from the <span className="italic text-accent">Himalayan hills.</span>
          </h1>
          <p className="font-body text-muted-foreground">
            Guides to Nepali specialty coffee: how it is grown, graded, roasted and brewed.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {articles.map((a) => (
            <article key={a.slug} className="group rounded-lg border overflow-hidden flex flex-col" style={{ borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card))" }}>
              <Link to={`/journal/${a.slug}`} className="block aspect-[4/3] overflow-hidden">
                <img src={ARTICLE_IMAGES[a.slug]} alt={a.imageAlt} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <p className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-3">
                  <time dateTime={a.published}>{formatDate(a.published)}</time> · {a.readMinutes} min read
                </p>
                <h2 className="font-display text-xl font-semibold text-foreground mb-3 leading-snug">
                  <Link to={`/journal/${a.slug}`} className="hover:text-accent transition-colors">{a.title}</Link>
                </h2>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{a.excerpt}</p>
                <Link to={`/journal/${a.slug}`} className="inline-flex items-center gap-2 font-body text-sm text-accent hover:gap-3 transition-all" aria-label={`Read: ${a.title}`}>
                  Read article <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default Journal;
