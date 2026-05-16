const milestones = [
  { year: "30+", label: "Years of Clinical Practice" },
  { year: "15K+", label: "Patients Treated" },
  { year: "CPD", label: "Continuous Professional Development" },
  { year: "EBP", label: "Evidence-Based Clinical Practice" },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <div className="h-px w-16 bg-accent mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-[3.2rem] font-light mb-5 tracking-wide">
            Clinical Experience
          </h2>
          <p className="font-body text-primary-foreground/75 max-w-lg mx-auto font-light">
            Three decades dedicated to advancing dental care through continuous learning and clinical mastery.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-16">
          {milestones.map((m) => (
            <div key={m.label} className="text-center">
              <span className="font-display text-[3.5rem] md:text-7xl text-accent font-light block mb-4">
                {m.year}
              </span>
              <span className="font-body text-sm text-primary-foreground/65 tracking-wide uppercase">
                {m.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-24 border-t border-primary-foreground/10 pt-14 max-w-2xl mx-auto">
          <p className="font-body text-primary-foreground/80 font-light leading-relaxed text-center">
            Dr. Essam Makdesi is an internationally experienced general dentist whose career spans
            multiple countries and diverse patient populations. His approach combines time-tested
            clinical fundamentals with modern advancements in dental science, ensuring every patient
            receives care of the highest calibre.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
