"use client";

import { ArrowUp, Mail, Menu, X } from "lucide-react";
import Image from "next/image";
import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { id: "about", label: "About Us" },
  { id: "products", label: "Products" },
  { id: "difference", label: "Why Choose Us" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const whatsappUrl = "https://wa.me/6282238366883";
const emailUrl = "mailto:admin@aidece.ai";

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="31"
      height="31"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.55"
    >
      <path d="M4.4 19.7l1.1-4a7.8 7.8 0 1 1 2.9 2.8z" />
      <path d="M9 8.7c.3 3.2 2.2 5.4 6.1 6.4" />
      <path d="M9 8.7l1.6-.5 1 2.2-.9.9" />
      <path d="M15.1 15.1l.9-1 2 .9-.3 1.5" />
    </svg>
  );
}

export default function SiteHeader() {
  const [activeSection, setActiveSection] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const getCurrentSection = () => {
      const activationPoint = Math.min(window.innerHeight * 0.42, 360);
      let currentSection = "";

      setShowScrollTop(window.scrollY > 0);

      for (const item of navItems) {
        const section = document.getElementById(item.id);

        if (!section) {
          continue;
        }

        const rect = section.getBoundingClientRect();
        const isCurrent =
          rect.top <= activationPoint && rect.bottom > activationPoint;

        if (isCurrent) {
          currentSection = item.id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    let animationFrame = 0;
    const handleScroll = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(getCurrentSection);
    };

    getCurrentSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", getCurrentSection);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", getCurrentSection);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const animateScrollTo = (targetY: number) => {
    const startY = window.scrollY;
    const distance = targetY - startY;
    const duration = Math.min(1100, Math.max(520, Math.abs(distance) * 0.45));
    const startTime = window.performance.now();

    const easeOutCubic = (progress: number) => 1 - Math.pow(1 - progress, 3);

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const nextY = startY + distance * easeOutCubic(progress);

      window.scrollTo(0, nextY);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);

    if (!section) {
      return;
    }

    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSectionLink = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    window.history.pushState(null, "", `#${sectionId}`);
    scrollToSection(sectionId);
  };

  const scrollToTop = (event?: MouseEvent<HTMLAnchorElement>) => {
    event?.preventDefault();
    window.history.pushState(null, "", "#top");
    setActiveSection("");
    animateScrollTo(0);
  };

  return (
    <>
      <header className="site-header" ref={headerRef}>
        <a className="brand" href="#" aria-label="AI.DECE home">
          <Image
            src="/wallet/logo-transparent-white.png"
            alt="AI.DECE logo"
            width={500}
            height={177}
            priority
          />
        </a>
        <nav
          className={`main-nav ${isMenuOpen ? "is-open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? "active" : ""}`}
              data-active={activeSection === item.id ? "true" : undefined}
              onClick={(event) => handleSectionLink(event, item.id)}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a
            href="#contact"
            className="pill-button small"
            onClick={(event) => handleSectionLink(event, "contact")}
          >
            Request Demo
          </a>
          <button
            type="button"
            className="nav-menu-button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="primary-navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <div className="floating-action-stack">
        <a
          href="#top"
          className={`scroll-action ${showScrollTop ? "visible" : ""}`}
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <ArrowUp size={25} />
        </a>
        <a
          className="whatsapp-action"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact AI.DECE on WhatsApp"
        >
          <WhatsAppIcon />
        </a>
        <a className="email-action" href={emailUrl} aria-label="Email AI.DECE">
          <Mail size={25} />
        </a>
      </div>
    </>
  );
}
