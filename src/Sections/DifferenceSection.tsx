import { differenceCards } from "./sectionData";

export default function DifferenceSection() {
  return (
    <section className="tools section-frame" id="difference">
      <div className="tools-copy">
        <p className="eyebrow">Why Choose Us</p>
        <h2>
          What Makes Us
          <br />
          <span className="logo-gradient-text">Different</span>
        </h2>
        <p>
          We don&apos;t just provide AI solutions, we deliver transformative
          experiences that drive real business results.
        </p>
      </div>
      <div className="tools-panel">
        {differenceCards.map(({ icon: Icon, title, copy }) => (
          <article key={title}>
            <div className="difference-icon" aria-hidden="true">
              <Icon size={24} />
            </div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
