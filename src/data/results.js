export const RESULT_CATEGORIES = [
  { id: "orthodontics", label: "تقويم الأسنان" },
  { id: "root-canal", label: "حشو العصب" },
  { id: "critical-cases", label: "حالات حرجة" },
  { id: "cleaning", label: "التنظيف" },
];

function createCases({ category, prefix, count, treatment, afterOverrides = {} }) {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1;
    const before = `${prefix}${number}`;
    const after =
      afterOverrides[number] ??
      `${prefix}${number === 1 ? "12" : `${number}1`}`;

    return {
      id: `${category}-${number}`,
      category,
      title: `${treatment} - حالة ${number}`,
      treatment,
      before: `/img/${before}.jpeg`,
      after: `/img/${after}.jpeg`,
    };
  });
}

export const RESULTS = [
  ...createCases({
    category: "orthodontics",
    prefix: "tak",
    count: 5,
    treatment: "تقويم الأسنان",
  }),
  ...createCases({
    category: "root-canal",
    prefix: "hash",
    count: 9,
    treatment: "حشو العصب",
    afterOverrides: { 4: "ahsh41" },
  }),
  ...createCases({
    category: "critical-cases",
    prefix: "tlp",
    count: 1,
    treatment: "حالة حرجة",
  }),
  ...createCases({
    category: "cleaning",
    prefix: "clen",
    count: 4,
    treatment: "تنظيف الأسنان",
  }),
];
