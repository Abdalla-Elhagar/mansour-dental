import { useNavigate } from "react-router-dom";
import { Hero, ServicesSection, AboutPreview, ContactCta, ResultsPreview } from "@/features/home";

export default function Home() {
  const navigate = useNavigate();

  function showServiceResults(category) {
    navigate(`/results?category=${encodeURIComponent(category)}`);
  }

  return (
    <main>
      <Hero />
      <ServicesSection onSelectService={showServiceResults} />
      <ResultsPreview />
      <AboutPreview />
      <ContactCta />
    </main>
  );
}
