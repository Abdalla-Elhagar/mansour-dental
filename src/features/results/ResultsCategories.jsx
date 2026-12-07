import { RESULT_CATEGORIES } from "@/data/results.js";

export default function ResultsCategories({ activeCategory, onCategoryChange }) {
  return (
    <div className="results-categories" aria-label="تصنيفات الحالات">
      {RESULT_CATEGORIES.map(({ id, label }) => (
        <button
          key={id}
          className={`results-categories__button${activeCategory === id ? " is-active" : ""}`}
          type="button"
          aria-pressed={activeCategory === id}
          onClick={() => onCategoryChange(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
