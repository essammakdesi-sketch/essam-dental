const PhilosophySection = () => {
  return (
    <section id="philosophy" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-display text-4xl md:text-[3.2rem] font-light text-primary mb-14 tracking-wide">
          Professional Philosophy
        </h2>

        <blockquote className="font-display text-[1.75rem] md:text-[2.15rem] text-primary/90 italic font-light leading-[1.6] mb-16 max-w-xl mx-auto">
          "Dentistry, at its finest, is the union of science and empathy — where clinical precision
          meets a genuine commitment to every patient's well-being."
        </blockquote>

        <div className="gold-line mx-auto mb-14" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-left">
          {[
            {
              title: "Precision",
              text: "Every treatment is delivered with meticulous attention to detail, ensuring the highest standard of clinical outcomes.",
            },
            {
              title: "Integrity",
              text: "Honest, transparent communication guides each patient relationship — building trust through ethical, evidence-based care.",
            },
            {
              title: "Compassion",
              text: "Patient comfort and well-being remain at the centre of every clinical decision, creating a calm and reassuring experience.",
            },
          ].map((pillar) => (
            <div key={pillar.title}>
              <h3 className="font-display text-xl text-accent mb-3 tracking-wider">{pillar.title}</h3>
              <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
