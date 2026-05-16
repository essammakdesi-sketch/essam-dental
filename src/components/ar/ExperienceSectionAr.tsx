const milestones = [
  { year: "+30", label: "عاماً من الممارسة السريرية" },
  { year: "EBP", label: "ممارسة قائمة على الأدلة العلمية" },
  { year: "CPD", label: "تطوير مهني مستمر" },
  { year: "+آلاف", label: "الحالات السريرية ضمن مسيرته المهنية" },
];

const ExperienceSectionAr = () => {
  return (
    <section id="experience" className="section-padding bg-primary text-primary-foreground" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <div className="h-px w-16 bg-accent mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-[3.2rem] font-light mb-5 tracking-wide">
            الخبرة السريرية
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-16">
          {milestones.map((m) => (
            <div key={m.label} className="text-center">
              <span className="font-display text-[3.5rem] md:text-7xl text-accent font-light block mb-4">
                {m.year}
              </span>
              <span className="font-body text-sm text-primary-foreground/65 tracking-wide">
                {m.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-24 border-t border-primary-foreground/10 pt-14 max-w-2xl mx-auto">
          <p className="font-body text-primary-foreground/80 font-light leading-relaxed text-center">
            الدكتور عصام مقدسي يتمتع بمسيرة مهنية طويلة في مجال طب الأسنان، جمع خلالها بين الخبرة العملية المتراكمة، والالتزام بالتحديث العلمي المستمر، والحرص على تقديم رعاية مبنية على المعرفة والدقة السريرية.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSectionAr;
