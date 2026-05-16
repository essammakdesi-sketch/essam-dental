import heroImage from "@/assets/hero-dental.jpg";
import { Link } from "react-router-dom";

const HeroSectionAr = () => {
  return (
    <section className="relative min-h-screen flex items-center" dir="rtl">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="عيادة أسنان حديثة وراقية"
          className="h-full w-full object-cover brightness-110"
        />
        <div className="absolute inset-0 bg-primary/45" />
      </div>

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between section-padding py-6">
        <span className="font-display text-xl tracking-widest text-primary-foreground uppercase">
          د. عصام مقدسي
        </span>
        <div className="hidden md:flex items-center gap-10">
          <a
            href="#specializations"
            className="font-body text-sm tracking-wider text-primary-foreground/80 hover:text-accent transition-colors duration-300"
          >
            التخصصات
          </a>
          <a
            href="#philosophy"
            className="font-body text-sm tracking-wider text-primary-foreground/80 hover:text-accent transition-colors duration-300"
          >
            الفلسفة
          </a>
          <Link
            to="/ar/insights"
            className="font-body text-sm tracking-wider text-primary-foreground/80 hover:text-accent transition-colors duration-300"
          >
            الرؤى المهنية
          </Link>
          <a
            href="#experience"
            className="font-body text-sm tracking-wider text-primary-foreground/80 hover:text-accent transition-colors duration-300"
          >
            الخبرة
          </a>
          <a
            href="#contact"
            className="font-body text-sm tracking-wider text-primary-foreground/80 hover:text-accent transition-colors duration-300"
          >
            تواصل معنا
          </a>
          <Link
            to="/"
            className="font-body text-sm tracking-wider text-accent hover:text-accent/80 transition-colors duration-300"
          >
            English
          </Link>
        </div>
      </nav>

      {/* Hero content */}
      <div className="relative z-10 section-padding max-w-3xl">
        <div className="gold-line mb-10 animate-fade-up" />
        <h1 className="font-display text-[2.6rem] md:text-[3.8rem] font-light text-primary-foreground leading-[1.15] mb-6 animate-fade-up tracking-wider" style={{ animationDelay: "0.1s" }}>
          <span className="block">الدكتور</span>
          <span className="block mt-3 md:mt-4">عصام مقدسي</span>
        </h1>
        <p
          className="font-body text-sm md:text-base tracking-[0.1em] text-accent mb-2 animate-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
          طبيب أسنان عام بخبرة دولية
        </p>
        <p
          className="font-body text-lg md:text-xl text-primary-foreground/85 font-light max-w-xl mb-12 leading-relaxed animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          أكثر من ثلاثة عقود من الخبرة السريرية
          <br />
          والالتزام بالمعرفة العلمية الدقيقة
        </p>
        <div className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <a
            href="#contact"
            className="inline-block border border-accent/70 text-accent px-9 py-3.5 font-body text-sm tracking-[0.1em] hover:bg-accent hover:text-accent-foreground transition-all duration-300"
          >
            تواصل مهني
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="font-body text-xs tracking-widest text-primary-foreground/50">تصفّح</span>
        <div className="w-px h-8 bg-primary-foreground/30" />
      </div>
    </section>
  );
};

export default HeroSectionAr;
