import { useEffect } from "react";
import HeroSectionAr from "@/components/ar/HeroSectionAr";
import SpecializationsSectionAr from "@/components/ar/SpecializationsSectionAr";
import PhilosophySectionAr from "@/components/ar/PhilosophySectionAr";
import ExperienceSectionAr from "@/components/ar/ExperienceSectionAr";
import ContactSectionAr from "@/components/ar/ContactSectionAr";

const ArabicIndex = () => {
  useEffect(() => {
    document.title = "الدكتور عصام مقدسي | طبيب أسنان بخبرة دولية";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "الدكتور عصام مقدسي، طبيب أسنان عام بخبرة سريرية تتجاوز ثلاثة عقود. مسيرة مهنية قائمة على المعرفة العلمية والدقة السريرية والخبرة الدولية.");
    }
  }, []);

  return (
    <main className="overflow-x-hidden" dir="rtl" lang="ar">
      <HeroSectionAr />
      <SpecializationsSectionAr />
      <PhilosophySectionAr />
      <ExperienceSectionAr />
      <ContactSectionAr />
    </main>
  );
};

export default ArabicIndex;
