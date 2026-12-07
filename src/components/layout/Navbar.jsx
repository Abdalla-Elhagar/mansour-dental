import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import Logo from "../ui/Logo.jsx";
import useScrolled from "@/hooks/useScrolled.js";
import { NAV_LINKS, ROUTES } from "@/config/site.js";
import "./layout.css";

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const [activeSection, setActiveSection] = useState(hash || "");
  const scrolled = useScrolled();
  // الهيرو غامق: النافبار شفاف بنص أبيض فوق، وأبيض بعد السكرول أو في الصفحات الداخلية
  const solid = scrolled || pathname !== ROUTES.home;

  useEffect(() => {
    if (pathname !== ROUTES.home) {
      setActiveSection("");
      return undefined;
    }

    let frame = 0;

    function updateActiveSection() {
      const scrollLine = window.scrollY + window.innerHeight * 0.35;
      const sectionIds = ["services", "results", "about", "contact"];
      let current = "";

      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollLine) {
          current = `#${id}`;
        }
      });

      setActiveSection(current);
    }

    function handleScroll() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveSection);
    }

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (pathname === ROUTES.home && hash) setActiveSection(hash);
  }, [pathname, hash]);

  function isActive(link) {
    if (link.to.includes("#")) {
      const section = link.to.slice(link.to.indexOf("#"));
      if (section === "#results") {
        return pathname === ROUTES.results ||
          (pathname === ROUTES.home && activeSection === section);
      }
      if (section === "#about") {
        return pathname === ROUTES.about ||
          (pathname === ROUTES.home && activeSection === section);
      }
      return pathname === ROUTES.home && activeSection === section;
    }

    return pathname === link.to;
  }

  return (
    <header className={`nav ${solid ? "nav--solid" : ""}`}>
      <Container className="nav__in">
        <Logo light={!solid} />
        <nav className="nav__links" aria-label="التنقل الرئيسي">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={isActive(l) ? "is-active" : ""}
              aria-current={isActive(l) ? "page" : undefined}
              onClick={() => {
                if (l.to.includes("#")) {
                  setActiveSection(l.to.slice(l.to.indexOf("#")));
                }
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Button to={ROUTES.booking} size="sm">احجز موعد</Button>
      </Container>
    </header>
  );
}
