import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ArabicIndex from "./pages/ArabicIndex";
import ArabicInsights from "./pages/ArabicInsights";
import ArticleEvidenceBased from "./pages/ar/ArticleEvidenceBased";
import ArticleLongTermPlanning from "./pages/ar/ArticleLongTermPlanning";
import ArticleProfessionalDevelopment from "./pages/ar/ArticleProfessionalDevelopment";
import VeneersArticle from "./pages/VeneersArticle";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/ar" element={<ArabicIndex />} />
          <Route path="/ar/insights" element={<ArabicInsights />} />
          <Route path="/ar/insights/clinical-science" element={<ArticleEvidenceBased />} />
          <Route path="/ar/insights/evidence-based-practice" element={<ArticleEvidenceBased />} />
          <Route path="/ar/insights/long-term-treatment-planning" element={<ArticleLongTermPlanning />} />
          <Route path="/ar/insights/professional-development" element={<ArticleProfessionalDevelopment />} />
          <Route path="/ar/insights/continuous-professional-development" element={<ArticleProfessionalDevelopment />} />
          <Route path="/ar/insights/veneers" element={<VeneersArticle />} />
          <Route path="/ar/veneers" element={<VeneersArticle />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
