import { Link } from "react-router-dom";
import { useEffect } from "react";

export type ArticleContent = {
  dir: "rtl" | "ltr";
  lang: string;
  brand: string;
  navHome: string;
  navInsights: string;
  insightsHref: string;
  switchLang: { label: string; href: string };
  backLabel: string;
  category: string;
  title: string;
  readTime: string;
  paragraphs: string[];
  footer: string;
  metaTitle: string;
  metaDescription: string;
};

type Props = { content: ArticleContent };

const ArticlePage = ({ content }: Props) => {
  const isRtl = content.dir === "rtl";

  useEffect(() => {
    document.title = content.metaTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", content.metaDescription);
  }, [content.metaTitle, content.metaDescription]);

  return (
    <main
      className="overflow-x-hidden bg-background min-h-screen"
      dir={content.dir}
      lang={content.lang}
    >
      {/* Navigation */}
      <nav className="flex items-center justify-between section-padding py-6 md:py-8 border-b border-border/60">
        <Link
          to={isRtl ? "/ar" : "/"}
          className="font-display text-xl tracking-widest text-primary uppercase"
        >
          {content.brand}
        </Link>
        <div className="hidden md:flex items-center gap-10">
          <Link
            to={isRtl ? "/ar" : "/"}
            className="font-body text-sm tracking-wider text-primary/70 hover:text-accent transition-colors duration-300"
          >
            {content.navHome}
          </Link>
          <Link
            to={content.insightsHref}
            className="font-body text-sm tracking-wider text-primary/70 hover:text-accent transition-colors duration-300"
          >
            {content.navInsights}
          </Link>
          <Link
            to={content.switchLang.href}
            className="font-body text-sm tracking-wider text-accent hover:text-accent/80 transition-colors duration-300"
          >
            {content.switchLang.label}
          </Link>
        </div>
      </nav>

      {/* Article */}
      <article className="section-padding pt-20 md:pt-28 pb-20 md:pb-28">
        <div className="max-w-3xl mx-auto">
          <Link
            to={content.insightsHref}
            className="inline-block mb-10 font-body text-xs tracking-[0.25em] text-accent uppercase hover:text-primary transition-colors"
          >
            {content.backLabel}
          </Link>
          <p className="text-center font-body text-[0.7rem] md:text-xs tracking-[0.3em] text-accent uppercase mb-6">
            {content.category}
          </p>
          <h1 className="text-center font-display text-[2.2rem] sm:text-4xl md:text-[3rem] font-light text-primary leading-[1.25] tracking-wide mb-8">
            {content.title}
          </h1>
          <div className="gold-line mx-auto mb-6" />
          <p className="text-center font-body text-xs tracking-[0.25em] text-muted-foreground/80 uppercase mb-14">
            {content.readTime}
          </p>
          <div className="space-y-7 md:space-y-8">
            {content.paragraphs.map((p, i) => (
              <p
                key={i}
                className="font-body text-base md:text-lg text-foreground/85 font-light leading-[2.1] text-justify"
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="section-padding py-10 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-body text-xs text-muted-foreground/70 tracking-wider">
            {content.footer}
          </p>
        </div>
      </footer>
    </main>
  );
};

export default ArticlePage;