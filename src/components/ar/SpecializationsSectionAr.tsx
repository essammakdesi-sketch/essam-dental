import { Link } from "react-router-dom";
import { Crown, CircleDot, Sparkles, Microscope, HeartPulse, ClipboardList } from "lucide-react";

const specializations = [
  {
    icon: CircleDot,
    title: "زراعة الأسنان وإعادة التأهيل الفموي",
    description: "خبرة واسعة في تخطيط الحالات التعويضية المعقدة وإعادة الوظيفة الفموية بصورة متوازنة ومستقرة.",
  },
  {
    icon: Crown,
    title: "التركيبات السنية والتعويضات الثابتة والمتحركة",
    description: "تصميم علاجات تعويضية تراعي التوازن البيولوجي والوظيفي والجمالي وفق أسس علمية راسخة.",
    articles: [
      { title: "📄 الفينير: الطريق السريع إلى الابتسامة المثالية", href: "/ar/veneers" },
    ],
  },
  {
    icon: Sparkles,
    title: "طب الأسنان التجميلي المحافظ",
    description: "تحسين المظهر الجمالي للابتسامة بأساليب تحافظ على البنية الطبيعية للأسنان وتدعم استدامتها.",
  },
  {
    icon: Microscope,
    title: "التشخيص السريري الشامل",
    description: "تقييم دقيق للحالة الفموية اعتماداً على الفحص المنهجي والتحليل المتكامل للمعطيات السريرية.",
  },
  {
    icon: ClipboardList,
    title: "تخطيط الحالات متعددة التخصصات",
    description: "إدارة علاجية تعتمد رؤية شمولية عند التعامل مع الحالات المركبة.",
  },
  {
    icon: HeartPulse,
    title: "العناية الوقائية وصحة اللثة",
    description: "مبادئ وقائية راسخة تهدف إلى الحفاظ على صحة الفم والأسنان على المدى الطويل.",
  },
];

const SpecializationsSectionAr = () => {
  return (
    <section id="specializations" className="section-padding bg-cream" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="font-display text-[2.6rem] md:text-[3.4rem] font-light text-primary mb-5 tracking-wider">
            التخصصات السريرية
          </h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto font-light">
            مسيرة مهنية ممتدة في مختلف مجالات طب الأسنان، ترتكز على الدقة السريرية، والتحليل العلمي، والتخطيط العلاجي المتكامل.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {specializations.map((spec, index) => {
            const hasArticles = Array.isArray((spec as any).articles) && (spec as any).articles.length > 0;
            const articles = ((spec as any).articles ?? []) as { title: string; href: string }[];

            return (
              <div
                key={spec.title}
                className={`group relative bg-card p-10 border border-border shadow-[0_2px_12px_-4px_hsl(var(--border))] hover:border-accent/40 transition-all duration-500 ${
                  hasArticles
                    ? "cursor-pointer hover:scale-[1.02] hover:shadow-xl"
                    : "hover:shadow-[0_6px_24px_-6px_hsl(var(--accent)/0.15)]"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <spec.icon
                  className="w-6 h-6 text-accent mb-7 group-hover:scale-110 transition-transform duration-300"
                  strokeWidth={1.5}
                />
                <h3 className="font-display text-[1.45rem] text-foreground mb-3 tracking-wide">
                  {spec.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">
                  {spec.description}
                </p>

                {hasArticles && (
                  <div className="mt-6 pt-5 border-t border-accent/30 bg-transparent opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-96 transition-all duration-500">
                    <p className="font-body text-[0.7rem] tracking-[0.25em] text-accent uppercase mb-3">
                      مقالات ذات صلة
                    </p>
                    <ul className="space-y-2">
                      {articles.map((article) => (
                        <li key={article.href}>
                          <Link
                            to={article.href}
                            className="font-body text-sm text-foreground/80 hover:text-accent transition-colors duration-300 block"
                          >
                            {article.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SpecializationsSectionAr;
