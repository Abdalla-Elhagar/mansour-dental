import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Info } from "lucide-react";
import Section from "@/components/ui/Section.jsx";
import SectionHeading from "@/components/ui/SectionHeading.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import { RESULT_CATEGORIES, RESULTS } from "@/data/results.js";
import ComparisonCard from "@/features/results/ComparisonCard.jsx";
import ResultsCategories from "@/features/results/ResultsCategories.jsx";
import "@/features/results/results.css";

export default function Results() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const validCategory = RESULT_CATEGORIES.find(({ id }) => id === requestedCategory);
  const [activeCategory, setActiveCategory] = useState(
    validCategory?.id ?? RESULT_CATEGORIES[0].id,
  );

  useEffect(() => {
    if (validCategory) setActiveCategory(validCategory.id);
  }, [validCategory?.id]);

  function changeCategory(category) {
    setActiveCategory(category);
    setSearchParams({ category });
  }

  const filteredResults = RESULTS.filter(
    (item) => item.category === activeCategory,
  );

  return (
    <main className="results-page">
      <header className="results-intro">
        <div className="container">
          <span className="results-intro__eyebrow">نتائجنا</span>
          <h1>قبل وبعد</h1>
          <p>اسحب الخط لمقارنة الجانبين، أو اضغط على الصورة لعرضها بشكل أكبر.</p>
        </div>
      </header>
      <Section>
        <div className="results-disclaimer">
          <Info className="results-disclaimer__icon" size={20} aria-hidden="true" />
          <span>
            <strong>تنويه:</strong> صور الحالات قبل وبعد لا تُنشر إلا بعد الحصول على موافقة أصحابها.
          </span>
        </div>
        <SectionHeading
          align="center"
          title="شوف الفرق بنفسك"
          text="اختار الخدمة وحرك الخط الفاصل لمقارنة صور قبل وبعد."
        />
        <ResultsCategories
          activeCategory={activeCategory}
          onCategoryChange={changeCategory}
        />
        <div className="results-grid">
          {filteredResults.map((item, index) => (
            <Reveal key={item.id} delay={index * 80}>
              <ComparisonCard item={item} />
            </Reveal>
          ))}
        </div>
      </Section>
    </main>
  );
}
