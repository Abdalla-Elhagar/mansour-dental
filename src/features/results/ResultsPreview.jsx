import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Section from "@/components/ui/Section.jsx";
import SectionHeading from "@/components/ui/SectionHeading.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import { ROUTES } from "@/config/site.js";
import { RESULT_CATEGORIES, RESULTS } from "@/data/results.js";
import ComparisonCard from "./ComparisonCard.jsx";
import ResultsCategories from "./ResultsCategories.jsx";
import "./results.css";

export default function ResultsPreview() {
  const [activeCategory, setActiveCategory] = useState(RESULT_CATEGORIES[0].id);
  const filteredResults = RESULTS.filter(
    (item) => item.category === activeCategory,
  );

  return (
    <Section id="results" className="results-preview" tint>
      <SectionHeading
        align="center"
        title="شوف الفرق بنفسك"
        text="اسحب الخط بين قبل وبعد، وشوف تفاصيل كل مقارنة."
      />
      <ResultsCategories
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <div className="results-grid">
        {filteredResults.map((item) => (
          <Reveal key={item.id}>
            <ComparisonCard item={item} />
          </Reveal>
        ))}
      </div>
      <div className="results-preview__actions">
        <Link className="btn btn--blue" to={ROUTES.results}>
          عرض المزيد <ArrowLeft size={18} aria-hidden="true" />
        </Link>
      </div>
      <p className="results-preview__note">
        تُعرض صور الحالات بعد الحصول على موافقة أصحابها.
      </p>
    </Section>
  );
}
