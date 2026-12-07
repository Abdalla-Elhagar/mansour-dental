import { useEffect, useState } from "react";
import { CalendarCheck } from "lucide-react";
import Container from "@/components/ui/Container.jsx";
import Button from "@/components/ui/Button.jsx";
import Tooth3D from "./Tooth3D.jsx";
import { ROUTES } from "@/config/site.js";

const HERO_SLIDES = [
  "/img/sl1.png",
  "/img/sl2.png",
  "/img/sl3.png",
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => window.clearInterval(interval);
  }, []);

  function handleImageError(event) {
    const image = event.currentTarget;
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = "/img/image-placeholder.svg";
  }

  return (
    <section className="hero">
      <div className="hero__slides" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide}
            className={`hero__slide${activeSlide === index ? " is-active" : ""}`}
            src={slide}
            alt=""
            loading={index === 0 ? "eager" : "lazy"}
            onError={handleImageError}
          />
        ))}
      </div>
      <div className="hero__shade" />
      <div className="hero__dots" aria-label="صور الهيرو">
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide}
            type="button"
            className={activeSlide === index ? "is-active" : ""}
            aria-label={`عرض الصورة ${index + 1}`}
            aria-pressed={activeSlide === index}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
      <Container className="hero__in">
        <div className="hero__text">
          <h1>ابتسامتك في إيد فريق متكامل</h1>
          <p>أحدث التقنيات والأجهزة الطبية في كل فروع طب الأسنان. مهما كانت مشكلتك، علاجها عندنا.</p>
          <div className="hero__cta">
            <Button to={ROUTES.booking} icon={CalendarCheck}>احجز موعدك</Button>
            <Button to="/#services" variant="ghost">شوف الخدمات</Button>
          </div>
        </div>
        <Tooth3D />
      </Container>
    </section>
  );
}
