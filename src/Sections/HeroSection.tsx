"use client";

import type { MouseEvent } from "react";

export default function HeroSection() {
  const scrollToContact = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.history.pushState(null, "", "#contact");
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="hero section-frame" id="hero">
      <p className="eyebrow">Transforming Business with AI</p>
      <h1>
        Transforming Business Problems Into AI-Powered Solutions
      </h1>
      <p className="hero-copy">
        We design tailored AI systems that help businesses automate workflows,
        improve decision-making, optimize operations, and solve complex
        challenges across any industry.
      </p>
      <div className="hero-actions">
        <a className="pill-button" href="#contact" onClick={scrollToContact}>
          Request Demo
        </a>
      </div>
      <div className="hero-liquid" aria-hidden="true">
        <video
          src="/wallet/liquid-ball-animation.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
    </section>
  );
}
