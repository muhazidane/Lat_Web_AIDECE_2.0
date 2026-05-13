import { contactCards, sectionIcons } from "./sectionData";

const { MessageCircle } = sectionIcons;

export default function ContactSection() {
  return (
    <section className="download section-frame" id="contact">
      <div className="contact-intro">
        <p className="eyebrow">Contact AI.DECE</p>
        <h2>
          Ready To Transform
          <br />
          Your Operations?
        </h2>
        <p>
          Schedule a demo to explore AI solutions for financial tasks, data
          analysis, document analysis, chatbots, and voice agents.
          <br />
          Our team will help map the right path for your business.
        </p>
        <a
          className="pill-button"
          href="https://wa.me/6282238366883"
          target="_blank"
          rel="noopener noreferrer"
        >
          Schedule a Demo
        </a>
      </div>

      <div className="contact-panel">
        <div className="contact-grid">
          {contactCards.map(({ icon: Icon, title, detail }) => (
            <article className="contact-card" key={title}>
              <div className="contact-icon" aria-hidden="true">
                <Icon size={22} />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </article>
          ))}
        </div>

        <aside className="support-card">
          <div className="contact-icon" aria-hidden="true">
            <MessageCircle size={24} />
          </div>
          <h3>Need Immediate Assistance?</h3>
          <p>Our support team is available to help with any question.</p>
          <a
            className="pill-button support-button"
            href="https://wa.me/6282238366883"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contact Support
          </a>
        </aside>
      </div>
    </section>
  );
}
