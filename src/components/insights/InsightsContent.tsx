import { Link } from "react-router-dom";

export type InsightArticle = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  featured?: boolean;
  content?: string[];
  href?: string;
};

export type InsightsContent = {
  dir: "rtl" | "ltr";
  lang: string;
  brand: string;
  navHome: string;
  navInsights: string;
  switchLang: { label: string; href: string };
  eyebrow: string;
  title: string;
  intro: string;
  sectionLabel: string;
  readMore: string;
  comingSoon: string;
  footer: string;
  articles: InsightArticle[];
  featuredLabel?: string;
  moreLabel?: string;
};

type Props = { content: InsightsContent };

const InsightsPage = ({ content }: Props) => {
  const isRtl = content.dir === "rtl";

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
          <span className="font-body text-sm tracking-wider text-accent">
            {content.navInsights}
          </span>
          <Link
            to={content.switchLang.href}
            className="font-body text-sm tracking-wider text-accent hover:text-accent/80 transition-colors duration-300"
          >
            {content.switchLang.label}
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="section-padding pt-24 md:pt-32 pb-16 md:pb-20 bg-background">
        <div className="max-w-3xl mx-auto text-center">
          <div className="gold-line mx-auto mb-8" />
          <p className="font-body text-xs md:text-sm tracking-[0.25em] text-accent uppercase mb-6">
            {content.eyebrow}
          </p>
          <h1 className="font-display text-[2.6rem] md:text-[3.6rem] font-light text-primary leading-[1.2] tracking-wide mb-8">
            {content.title}
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground font-light leading-[2] max-w-2xl mx-auto">
            {content.intro}
          </p>
        </div>
      </section>

      {/* Articles grid */}
      <section className="section-padding pt-8 pb-24 md:pb-32 bg-background">
        <div className="max-w-6xl mx-auto">
          {content.articles.length > 0 ? (
            (() => {
              const featured = content.articles.find((a) => a.featured) ?? content.articles[0];
              const rest = content.articles.filter((a) => a.id !== featured.id);
              return (
                <div className="space-y-20 md:space-y-24">
                  {/* Featured article */}
                  <article className="bg-card border border-border/70 px-6 sm:px-10 md:px-16 py-14 md:py-20 shadow-sm">
                    <div className="max-w-3xl mx-auto">
                      <div className="flex items-center justify-center gap-3 mb-6">
                        <span className="h-px w-8 bg-accent" />
                        <span className="font-body text-[0.7rem] tracking-[0.3em] text-accent uppercase">
                          {content.featuredLabel ?? content.sectionLabel}
                        </span>
                        <span className="h-px w-8 bg-accent" />
                      </div>
                      <p className="text-center font-body text-[0.7rem] md:text-xs tracking-[0.3em] text-primary/70 uppercase mb-6">
                        {featured.category}
                      </p>
                      <h2 className="text-center font-display text-[2rem] sm:text-4xl md:text-[2.85rem] font-light text-primary leading-[1.25] tracking-wide mb-8">
                        {featured.title}
                      </h2>
                      <div className="gold-line mx-auto mb-10" />
                      {featured.content && featured.content.length > 0 ? (
                        <div className="space-y-7 md:space-y-8">
                          {featured.content.map((p, i) => (
                            <p
                              key={i}
                              className="font-body text-base md:text-lg text-foreground/85 font-light leading-[2.1] text-justify"
                            >
                              {p}
                            </p>
                          ))}
                        </div>
                      ) : (
                        <p className="font-body text-base md:text-lg text-muted-foreground font-light leading-[2] text-center">
                          {featured.excerpt}
                        </p>
                      )}
                      <div className="mt-12 pt-8 border-t border-border/60 flex items-center justify-center">
                        <span className="font-body text-xs tracking-[0.25em] text-muted-foreground/80 uppercase">
                          {featured.readTime}
                        </span>
                      </div>
                    </div>
                  </article>

                  {/* Other articles */}
                  {rest.length > 0 && (
                    <div>
                      <div className="flex items-center gap-4 mb-12">
                        <div className="h-px w-10 bg-accent" />
                        <span className="font-body text-xs tracking-[0.25em] text-primary/70 uppercase">
                          {content.moreLabel ?? content.sectionLabel}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
                        {rest.map((article) => (
                          <Link
                            key={article.id}
                            to={article.href ?? "#"}
                            className="group flex flex-col bg-card border border-border/70 p-8 md:p-10 transition-all duration-300 hover:border-accent/60 hover:shadow-md hover:-translate-y-1"
                          >
                            <span className="font-body text-[0.7rem] tracking-[0.25em] text-accent uppercase mb-5">
                              {article.category}
                            </span>
                            <h3 className="font-display text-2xl md:text-[1.65rem] font-light text-primary leading-snug mb-4 group-hover:text-accent transition-colors">
                              {article.title}
                            </h3>
                            <p className="font-body text-sm md:text-[0.95rem] text-muted-foreground font-light leading-[1.9] mb-8">
                              {article.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between pt-6 border-t border-border/60">
                              <span className="font-body text-xs tracking-wider text-muted-foreground/80">
                                {article.readTime}
                              </span>
                              <span className="font-body text-xs tracking-[0.2em] text-accent uppercase group-hover:text-primary transition-colors">
                                {content.readMore}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()
          ) : (
            <div className="max-w-xl mx-auto text-center py-16">
              <p className="font-body text-base text-muted-foreground font-light leading-loose">
                {content.comingSoon}
              </p>
            </div>
          )}
        </div>
      </section>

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

export default InsightsPage;