import Image from "next/image";
import { certificationCards, sectionIcons } from "./sectionData";

const { BadgeCheck, Trophy } = sectionIcons;

export default function CertificationsSection() {
  return (
    <section
      className="certifications section-frame"
      id="certifications"
      aria-label="AI.DECE certifications"
    >
      <div className="certification-heading">
        <p className="eyebrow">Certifications</p>
        <h2>
          Certified Expertise For
          <br />
          <span className="logo-gradient-text">Reliable AI Delivery</span>
        </h2>
        <p>
          Our team is backed by professional certifications across AI, software
          engineering, cyber security, and data-driven automation, helping every
          solution meet practical, secure, and globally aligned standards.
        </p>
      </div>

      <div className="certification-showcase">
        <div className="certification-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="certification-proof">
          <div className="proof-icon" aria-hidden="true">
            <Trophy size={28} />
          </div>
          <strong>Internationally Certified</strong>
          <p>
            Built by specialists trained across reputable local and global
            institutions.
          </p>
        </div>

        <div className="certification-grid">
          {certificationCards.map((certification) => (
            <article className="certification-card" key={certification.name}>
              <div className={`certification-logo ${certification.logoTone}`}>
                <Image
                  src={certification.logo}
                  alt={`${certification.name} certification logo`}
                  width={260}
                  height={150}
                />
              </div>
              <div>
                <h3>{certification.name}</h3>
                <p>{certification.field}</p>
              </div>
              <BadgeCheck size={20} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
