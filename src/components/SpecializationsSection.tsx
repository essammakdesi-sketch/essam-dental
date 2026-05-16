import { Crown, CircleDot, Sparkles, Microscope, HeartPulse, ClipboardList } from "lucide-react";

const specializations = [
  {
    icon: Crown,
    title: "Advanced Prosthodontics",
    description: "Custom crowns, bridges, and full-mouth rehabilitations designed for optimal function, aesthetics, and long-term durability.",
  },
  {
    icon: CircleDot,
    title: "Dental Implants (Restorative Focus)",
    description: "Restorative implant planning and prosthetic integration focused on precision fit, natural appearance, and lasting results.",
  },
  {
    icon: Sparkles,
    title: "Aesthetic & Cosmetic Dentistry",
    description: "Veneers, whitening, and smile design tailored to each patient's facial proportions and personal goals.",
  },
  {
    icon: Microscope,
    title: "Comprehensive Oral Diagnostics",
    description: "Thorough clinical assessments using advanced diagnostic protocols for accurate evaluation and informed treatment planning.",
  },
  {
    icon: HeartPulse,
    title: "Periodontal Care",
    description: "Evidence-based periodontal management aimed at preserving gum health, supporting tooth longevity, and preventing disease progression.",
  },
  {
    icon: ClipboardList,
    title: "Complex Case Treatment Planning",
    description: "Coordinated, multidisciplinary treatment strategies for patients requiring comprehensive or interdisciplinary dental care.",
  },
];

const SpecializationsSection = () => {
  return (
    <section id="specializations" className="section-padding bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="font-display text-[2.6rem] md:text-[3.4rem] font-light text-primary mb-5 tracking-wider">
            Clinical Specializations
          </h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto font-light">
            A comprehensive approach to dental care, refined over three decades of practice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {specializations.map((spec, index) => (
            <div
              key={spec.title}
              className="group bg-card p-10 border border-border shadow-[0_2px_12px_-4px_hsl(var(--border))] hover:border-accent/40 hover:shadow-[0_6px_24px_-6px_hsl(var(--accent)/0.15)] transition-all duration-500"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <spec.icon className="w-6 h-6 text-accent mb-7 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
              <h3 className="font-display text-[1.45rem] text-foreground mb-3 tracking-wide">{spec.title}</h3>
              <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">
                {spec.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecializationsSection;
