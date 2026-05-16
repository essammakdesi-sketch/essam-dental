import ArticlePage, { type ArticleContent } from "@/components/insights/ArticlePage";

const content: ArticleContent = {
  dir: "rtl",
  lang: "ar",
  brand: "د. عصام مقدسي",
  navHome: "الصفحة الرئيسية",
  navInsights: "الرؤى المهنية",
  insightsHref: "/ar/insights",
  switchLang: { label: "English", href: "/insights" },
  backLabel: "→ العودة إلى الرؤى المهنية",
  category: "تخطيط علاجي",
  title: "تخطيط العلاج بعيد المدى ومصلحة المريض",
  readTime: "٧ دقائق قراءة",
  paragraphs: [
    "النجاح الحقيقي في العلاج لا يُقاس فقط بالنتيجة اللحظية، بل بقدرة الخطة العلاجية على الحفاظ على الاستقرار الوظيفي والحيوي لسنوات طويلة.",
    "بعض الحلول قد تبدو ناجحة وسريعة في البداية، لكنها قد لا تكون الخيار الأمثل على المدى البعيد إذا لم تُبنَ على تقييم شامل ودراسة دقيقة للحالة.",
    "لهذا فإن التخطيط العلاجي المسؤول يتطلب التفكير بما سيحدث بعد سنوات، وليس فقط بما يبدو مناسباً في اللحظة الحالية.",
    "الهدف من العلاج ليس تنفيذ إجراء تقني فحسب، بل الوصول إلى توازن طويل الأمد يحافظ على صحة الفم ووظائفه واستقراره الحيوي بأقل تدخل ممكن.",
  ],
  footer: `© ${new Date().getFullYear()} د. عصام مقدسي — طبيب أسنان عام دولي. جميع الحقوق محفوظة.`,
  metaTitle: "تخطيط العلاج بعيد المدى ومصلحة المريض | د. عصام مقدسي",
  metaDescription:
    "تأمل في أهمية بناء خطط علاجية طويلة الأمد تراعي الاستقرار الوظيفي والحيوي قبل الحلول السريعة والمؤقتة.",
};

const ArticleLongTermPlanning = () => <ArticlePage content={content} />;
export default ArticleLongTermPlanning;