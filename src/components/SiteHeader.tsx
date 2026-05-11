"use client";

import { ArrowUp, Mail } from "lucide-react";
import Image from "next/image";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";

const navItems = [
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "difference", label: "Why Choose Us" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const whatsappUrl = "https://wa.me/6282238366883";
const emailUrl = "mailto:admin@aidece.com";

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
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const getCurrentSection = () => {
      const scrollPosition = window.scrollY + 180;
      let currentSection = navItems[0].id;

      for (const item of navItems) {
        const section = document.getElementById(item.id);

        if (!section) {
          continue;
        }

        if (scrollPosition >= section.offsetTop) {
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
      setShowTopButton(window.scrollY > 24);
    };

    getCurrentSection();
    window.addEventListener("scroll", getCurrentSection, { passive: true });
    window.addEventListener("resize", getCurrentSection);

    return () => {
      window.removeEventListener("scroll", getCurrentSection);
      window.removeEventListener("resize", getCurrentSection);
    };
  }, []);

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
    window.history.pushState(null, "", `#${sectionId}`);
    scrollToSection(sectionId);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#" aria-label="AI.DECE home">
          <Image
            src="/wallet/logo-transparent-white.png"
            alt="AI.DECE logo"
            width={500}
            height={177}
            priority
          />
        </a>
        <nav className="main-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "active" : ""}
              onClick={(event) => handleSectionLink(event, item.id)}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="pill-button small"
          onClick={(event) => handleSectionLink(event, "contact")}
        >
          Request Demo
        </a>
      </header>

      <div className="floating-action-stack">
        <button
          type="button"
          className={`scroll-action ${showTopButton ? "visible" : ""}`}
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <ArrowUp size={25} />
        </button>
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
