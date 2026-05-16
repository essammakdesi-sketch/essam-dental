import { Mail, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-cream">
      <div className="max-w-4xl mx-auto text-center">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-display text-[2.6rem] md:text-[3.4rem] font-light text-primary mb-5 tracking-wider">
          Get in Touch
        </h2>
        <p className="font-body text-muted-foreground max-w-md mx-auto font-light mb-20">
          For consultations, professional inquiries, or collaboration opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-xl mx-auto mb-24">
          {[
            { icon: Mail, label: "Email", value: "dr.essam.makdesi@hotmail.com" },
            { icon: MapPin, label: "Practice", value: "International" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-3">
              <item.icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
              <span className="font-body text-xs tracking-widest text-muted-foreground uppercase">
                {item.label}
              </span>
              <span className="font-body text-sm text-foreground">{item.value}</span>
            </div>
          ))}
        </div>

        <a
          href="mailto:dr.essam.makdesi@hotmail.com"
          className="inline-block border border-primary text-primary px-10 py-3.5 font-body text-sm tracking-[0.15em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          Send a Message
        </a>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-28 pt-8 border-t border-border text-center">
        <p className="font-body text-xs text-muted-foreground/70 tracking-wider">
          © {new Date().getFullYear()} Dr. Essam Makdesi — International General Dentist. All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
