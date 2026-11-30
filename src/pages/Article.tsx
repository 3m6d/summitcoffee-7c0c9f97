import { Fragment, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NotFound from "@/pages/NotFound";
import { articles, getArticle, formatArticleDate as formatDate, type ArticleBlock } from "@/data/articles";
import { ARTICLE_IMAGES } from "@/lib/articleImages";

/** Turn "[label](/path)" in article text into router links. Only site-relative paths are allowed. */
const renderInline = (text: string): ReactNode[] =>
  text.split(/(\[[^\]]+\]\(\/[^)\s]*\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
    return m ? (
      <Link key={i} to={m[2]} className="text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent">
        {m[1]}
      </Link>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    );
  });

const Block = ({ block }: { block: ArticleBlock }) => {
  switch (block.type) {
    case "h2":
      return <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mt-12 mb-4">{block.text}</h2>;
    case "ul":
      return (
        <ul className="list-disc pl-6 space-y-2 my-6 marker:text-accent">
          {block.items.map((item) => <li key={item}>{renderInline(item)}</li>)}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="my-10 border-l-2 pl-6 font-display text-xl md:text-2xl italic text-foreground/80" style={{ borderColor: "hsl(var(--accent))" }}>
          {block.text}
        </blockquote>
      );
    default:
      return <p className="my-5">{renderInline(block.text)}</p>;
  }
};

const Article = () => {
  const { slug = "" } = useParams();
  const article = getArticle(slug);
  if (!article) return <NotFound />;

  const others = articles.filter((a) => a.slug !== article.slug);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-24">
        <article className="container mx-auto px-6 max-w-3xl">
          <Link to="/journal" className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-accent transition-colors mb-10">
            <ArrowLeft size={16} /> All articles
          </Link>

          <header className="mb-10">
            <p className="font-body text-xs tracking-[0.25em] uppercase text-accent mb-4">
              <time dateTime={article.published}>{formatDate(article.published)}</time> · {article.readMinutes} min read
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground leading-tight mb-6">{article.title}</h1>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">{article.excerpt}</p>
          </header>

          <img
            src={ARTICLE_IMAGES[article.slug]}
            alt={article.imageAlt}
            className="w-full aspect-[16/9] object-cover rounded-lg mb-10 border"
            style={{ borderColor: "hsl(var(--gold) / 0.15)" }}
          />

          <div className="font-body text-base md:text-lg leading-relaxed text-foreground/85">
            {article.body.map((block, i) => <Block key={i} block={block} />)}
          </div>
        </article>

        <aside className="container mx-auto px-6 max-w-3xl mt-20 pt-10 border-t" style={{ borderColor: "hsl(var(--border))" }}>
          <h2 className="font-display text-xl text-foreground mb-6">Keep reading</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {others.map((a) => (
              <Link key={a.slug} to={`/journal/${a.slug}`} className="group flex gap-4 items-center">
                <img src={ARTICLE_IMAGES[a.slug]} alt="" loading="lazy" className="w-20 h-20 rounded object-cover shrink-0" />
                <span className="font-display text-base text-foreground group-hover:text-accent transition-colors leading-snug">{a.title}</span>
              </Link>
            ))}
          </div>
        </aside>
      </main>
      <Footer />
    </div>
  );
};

export default Article;
