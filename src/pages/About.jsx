import Reveal from "@/components/ui/Reveal.jsx";
import TiltCard from "@/components/ui/TiltCard.jsx";
import { ABOUT_TEAM_IMAGE, TEAM } from "@/data/team.js";
import "@/features/about/about.css";

function useImageFallback(event) {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied) return;
  image.dataset.fallbackApplied = "true";
  image.src = "/img/image-placeholder.svg";
}

export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="container">
          <Reveal className="about-hero__grid">
            <div className="about-hero__image">
              <img
                src={ABOUT_TEAM_IMAGE}
                alt="فريق مركز منصور للأسنان"
                loading="eager"
                onError={useImageFallback}
              />
              <span className="about-hero__orb" aria-hidden="true" />
            </div>
            <div className="about-hero__content">
              <span className="about-hero__eyebrow">عن المركز</span>
              <h1>فريق متكامل لخدمة ابتسامتك</h1>
              <p>
                في مركز منصور للأسنان بنقدّم رعاية متكاملة بتقنيات حديثة،
                وفريق طبي متخصص يهتم بتشخيص حالتك بدقة وتقديم العلاج المناسب لك.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <Reveal className="team-heading">
            <span>فريقنا الطبي</span>
            <h2>دكاترة على قدر ثقتك</h2>
          </Reveal>

          <div className="team-list">
            {TEAM.map((doctor, index) => (
              <Reveal key={doctor.name} delay={index * 90}>
                <TiltCard
                  as="article"
                  className={`doctor-card${index % 2 ? " doctor-card--reverse" : ""}`}
                  max={7}
                >
                  <div className="doctor-card__image">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      loading="lazy"
                      onError={useImageFallback}
                    />
                    <span className="doctor-card__number" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="doctor-card__content">
                    <span className="doctor-card__specialty">{doctor.specialty}</span>
                    <h3>{doctor.name}</h3>
                    <p>{doctor.description}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
