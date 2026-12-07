import Section from "@/components/ui/Section.jsx";
import Reveal from "@/components/ui/Reveal.jsx";
import Button from "@/components/ui/Button.jsx";
import { ROUTES } from "@/config/site.js";
import { ABOUT_TEAM_IMAGE } from "@/data/team.js";

function handleImageError(event) {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied) return;
  image.dataset.fallbackApplied = "true";
  image.src = "/img/image-placeholder.svg";
}

export default function AboutPreview() {
  return (
    <Section id="about">
      <Reveal className="about-preview">
        <div className="about-preview__image">
          <img
            src={ABOUT_TEAM_IMAGE}
            alt="فريق مركز منصور للأسنان"
            loading="lazy"
            onError={handleImageError}
          />
          <span className="about-preview__experience" aria-label="فريق طبي متكامل">
            <strong>فريقنا</strong>
            <span>متكامل ومتخصص</span>
          </span>
        </div>
        <div className="about-preview__content">
          <span className="about-preview__eyebrow">من نحن</span>
          <h2>ابتسامتك في أيدٍ واثقة</h2>
          <p>
            في مركز منصور للأسنان بنقدّم رعاية متكاملة بجميع تخصصات طب الأسنان،
            بفريق طبي متخصص وأحدث الأجهزة علشان نوصل بأمانة لأفضل نتيجة تحافظ على صحتك وتزيد ثقتك بابتسامتك.
          </p>
          <Button to={ROUTES.about} variant="blue">
            تعرف علينا
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
