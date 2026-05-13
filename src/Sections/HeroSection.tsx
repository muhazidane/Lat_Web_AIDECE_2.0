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
        Intelligent Business Solutions
        <br />
        Powered by AI
      </h1>
      <p className="hero-copy">
        AI.DECE delivers cutting-edge AI solutions for financial tasks, data
        analysis, document analysis, intelligent chatbots, and voice agents that
        streamline your business operations and enhance customer experiences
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
