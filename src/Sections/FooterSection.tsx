"use client";

import { Mail, Network, Phone } from "lucide-react";
import Image from "next/image";
import type { MouseEvent } from "react";
import { companyLinks, socialLinks, solutionLinks } from "./sectionData";

const scrollToSection = (sectionId: string) => {
  document
    .getElementById(sectionId)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function FooterSection() {
  const handleSectionLink = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const sectionId = href.replace("#", "");

    event.preventDefault();
    window.history.pushState(null, "", href);
    scrollToSection(sectionId);
  };

  const handleSolutionLink = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const productId = href.replace("#", "");

    event.preventDefault();
    window.history.pushState(null, "", href);
    window.dispatchEvent(
      new CustomEvent("aidece:product-select", { detail: productId })
    );
    scrollToSection("products");
  };

  return (
    <>
      <footer className="site-footer section-frame" id="support">
        <div className="footer-brand">
          <Image
            src="/wallet/logo-transparent-white.png"
            alt="AI.DECE logo"
            width={500}
            height={177}
          />
          <p>
            Transforming business challenges into intelligent AI-powered
            solutions tailored for companies across industries.
          </p>
          <div className="social-buttons" aria-label="AI.DECE social media">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                href={href}
                key={label}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit AI.DECE on ${label}`}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-column">
          <h4>Solutions</h4>
          {solutionLinks.map(({ label, href }) => (
            <a
              href={href}
              key={label}
              onClick={(event) => handleSolutionLink(event, href)}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          {companyLinks.map(({ label, href }) => (
            <a
              href={href}
              key={label}
              onClick={(event) => handleSectionLink(event, href)}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="footer-join">
          <h4>Join Us</h4>
          <p>
            Facing complex challenges? Let AI.DECE help you transform them into
            intelligent AI-powered solutions tailored to your unique needs and
            goals.
          </p>
          <a className="footer-contact-line" href="mailto:admin@aidece.ai">
            <Mail size={18} />
            admin@aidece.ai
          </a>
          <a className="footer-contact-line" href="tel:+6282238366883">
            <Phone size={18} />
            +62 822-3836-6883
          </a>
          <div className="footer-actions">
            <a
              className="pill-button footer-support-button"
              href="https://wa.me/6282238366883"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact Us
            </a>
            <a
              className="ghost-footer-button"
              href="#contact"
              onClick={(event) => handleSectionLink(event, "#contact")}
            >
              Schedule Demo
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 AI.DECE. All Rights Reserved.</span>
          <a
            href="#contact"
            onClick={(event) => handleSectionLink(event, "#contact")}
          >
            Contact AI.DECE
          </a>
        </div>
      </footer>

      <Network className="network-mark" aria-hidden="true" size={360} />
    </>
  );
}
