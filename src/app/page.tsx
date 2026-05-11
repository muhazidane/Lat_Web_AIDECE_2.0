import {
  BarChart3,
  BadgeCheck,
  BrainCircuit,
  Bot,
  Clock,
  Cpu,
  Facebook,
  FileSearch,
  Handshake,
  Instagram,
  LifeBuoy,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  Phone,
  Settings2,
  ShieldCheck,
  Sparkles,
  Trophy,
  UsersRound,
  Youtube,
  Zap,
} from "lucide-react";
import Image from "next/image";
import ProductFeatureCarousel from "@/components/ProductFeatureCarousel";
import SiteHeader from "@/components/SiteHeader";

const featureCards = [
  {
    title: "AI Reporting",
    copy: "Real-time financial reporting tool with high accuracy, capable of generating dynamic charts and Excel outputs while integrating with platforms like WhatsApp for streamlined access.",
    points: [
      "Real-time data processing and analytics",
      "Dynamic chart and Excel outputs",
      "High-accuracy reporting",
      "Integration with WhatsApp and other platforms",
      "Secure on-premise deployment",
    ],
    demos: [
      { src: "/product-demos/report-chatbot.png", badge: "Report Simulation" },
      {
        src: "/product-demos/report-chatbot-diagram.png",
        badge: "Report Simulation Diagram",
      },
      {
        src: "/product-demos/report-chatbot-excel.png",
        badge: "Report Simulation Excel",
      },
      {
        src: "/product-demos/report-chatbot-excel2.png",
        badge: "Excel Field Output",
      },
    ],
  },
  {
    title: "AI Document Mastering",
    copy: "Smart AI system to help you organize, search, and ask anything from your documents, all automatically with AI.",
    points: [
      "AI Grouping Document places each file in the right folder",
      "AI Smart Searching finds documents by what is inside them",
      "AI Smart Chatbot answers questions based on your documents",
      "Connected features save time and make work easier",
      "Runs on your own server or in the cloud with data protection",
    ],
    demos: [
      {
        src: "/product-demos/mastering-document-grouping.png",
        badge: "AI Grouping Document",
      },
      {
        src: "/product-demos/mastering-document-searching.png",
        badge: "AI Smart Searching",
      },
      {
        src: "/product-demos/mastering-document-chatbot.png",
        badge: "AI Smart Chatbot",
      },
    ],
  },
  {
    title: "AI Document Reading",
    copy: "Smart automation for document ingestion and system input, extracting critical data from invoices, bank statements, POs, and more with automated input to systems such as Accurate.",
    points: [
      "Auto input to systems like Accurate",
      "Real-time analysis and checking for data or input errors",
      "Reads invoices, bank statements, PO, and more",
      "Real-time reconciliation and dashboards",
      "Auto-categorization of document types",
      "Supports ZIP and bulk uploads",
    ],
    demos: [
      { src: "/product-demos/document-dashboard.png", badge: "Dashboard" },
      { src: "/product-demos/document-upload.png", badge: "Upload Documents" },
      { src: "/product-demos/document-result.png", badge: "Result Extraction" },
      { src: "/product-demos/document-export.png", badge: "Export" },
    ],
  },
  {
    title: "Grobotik - AI Smart Chatbot",
    copy: "Human-like smart chatbot that supports multilingual, customizable responses with analytics, feedback grouping, conversation summarization, and automatic reporting.",
    points: [
      "Customizable chatbot name and style",
      "Dynamic and human-like answers",
      "Multilingual support and easy setup",
      "Conversation summarization and grouping",
      "Auto-reporting and feedback classification",
    ],
    demos: [
      { src: "/product-demos/grobotik-dashboard.png", badge: "Dashboard" },
      { src: "/product-demos/grobotik-knowledge.png", badge: "Knowledge Upload" },
      { src: "/product-demos/grobotik-report.png", badge: "Sales Report" },
      { src: "/product-demos/grobotik-chatbot.png", badge: "Chatbot" },
    ],
  },
  {
    title: "AI Voice Agent",
    copy: "Voice-based customer service automation that inherits all Grobotik features with added voice synthesis, supporting smart, secure conversations across languages and platforms.",
    points: [
      "All Grobotik features via voice interface",
      "Natural voice conversations",
      "Multilingual voice processing",
      "Conversation analysis and reporting",
      "Secure on-premise voice data handling",
      "Automatic recall and follow-up to re-engage customers",
    ],
    demos: [{ src: "/product-demos/voice.png", badge: "Voice Call" }],
  },
];

const advantageCards = [
  {
    icon: Sparkles,
    title: "NexGen AI Technology",
    copy: "Modern AI architectures tailored for financial operations, analytics, and customer experience.",
  },
  {
    icon: UsersRound,
    title: "Expert-Led Data Teams",
    copy: "AI engineers, financial analysts, data analysts, and CX specialists working as one delivery team.",
  },
  {
    icon: Settings2,
    title: "Fully Custom AI Solutions",
    copy: "Systems designed around your workflow, data, documents, and customer interaction needs.",
  },
  {
    icon: Handshake,
    title: "End-to-End Client Support",
    copy: "Guidance from discovery through deployment, optimization, and long-term operational support.",
  },
];

const differenceCards = [
  {
    icon: Cpu,
    title: "Cutting-Edge Technology",
    copy: "We leverage the latest advancements in AI, data analytics, and software development to keep your business at the forefront of the industry.",
  },
  {
    icon: BrainCircuit,
    title: "Expert Team",
    copy: "Our seasoned professionals bring deep experience in AI and data, enabling us to tackle complex challenges and deliver real results.",
  },
  {
    icon: Settings2,
    title: "Custom Solutions",
    copy: "Every business is unique, and so are our solutions, tailored to fit your needs through personalized strategies and intelligent automation.",
  },
  {
    icon: LifeBuoy,
    title: "Comprehensive Support",
    copy: "From initial consultation to post-deployment, we provide continuous support and optimization to grow with your business.",
  },
  {
    icon: ShieldCheck,
    title: "On-Premise Deployment",
    copy: "Our solutions are installed directly on your infrastructure, ensuring enterprise-grade data privacy and compliance without exposing sensitive info externally.",
  },
  {
    icon: Zap,
    title: "Smart, Real-Time AI",
    copy: "Dynamic and accurate real-time data analysis, document processing, and chatbot or voicebot automation, all built with customizable, self-learning AI.",
  },
];

const certificationCards = [
  {
    name: "AI Labs",
    field: "Artificial Intelligence",
    logo: "/certifications/aiLabs-certifications.png",
    logoTone: "square-native",
  },
  {
    name: "BNSP Indonesia",
    field: "Professional Competency",
    logo: "/certifications/bnsp-certifications.png",
    logoTone: "transparent-blue",
  },
  {
    name: "C++ Institute",
    field: "Software Engineering",
    logo: "/certifications/cpp-certifications.png",
    logoTone: "square-native",
  },
  {
    name: "Python Institute",
    field: "Programming And Automation",
    logo: "/certifications/pythonInstitute-certifications.png",
    logoTone: "transparent-blue",
  },
  {
    name: "Suzhou University",
    field: "International AI Training",
    logo: "/certifications/suzhou-certifications.webp",
    logoTone: "transparent-blue",
  },
];

const contactCards = [
  {
    icon: MapPin,
    title: "Visit Us",
    detail:
      "Ruko Victorian Blok CC06, Jalan Bintaro Utama Sektor 3A, Kel. Pondok Karya, Kec. Pondok Aren - Tangerang Selatan, Indonesia",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: "+62 822-3836-6883",
  },
  {
    icon: Mail,
    title: "Email Us",
    detail: "admin@aidece.com",
  },
  {
    icon: Clock,
    title: "Business Hours",
    detail: "Mon - Fri: 9:00 AM - 5:00 PM",
  },
];

const solutionLinks = [
  { label: "AI Reporting", href: "#product-ai-reporting" },
  { label: "AI Document Mastering", href: "#product-ai-document-mastering" },
  { label: "AI Document Reading", href: "#product-ai-document-reading" },
  { label: "Grobotik - AI Smart Chatbot", href: "#product-grobotik-ai-smart-chatbot" },
  { label: "AI Voice Agent", href: "#product-ai-voice-agent" },
];

const companyLinks = [
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why Choose Us", href: "#difference" },
  { label: "Contact Us", href: "#contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/ai.dece?igsh=ajN1bDVyeGVtZjZw",
    icon: Instagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/login",
    icon: Facebook,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: Youtube,
  },
];

export default function Home() {
  return (
    <div className="wallet-page">
      <video
        className="ambient-video"
        src="/wallet/liquid-ball-animation.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="page-shade" />

      <SiteHeader />

      <main>
        <section className="hero section-frame">
          <p className="eyebrow">Transforming Business with AI</p>
          <h1>
            Intelligent Business Solutions
            <br />
            Powered by AI
          </h1>
          <p className="hero-copy">
            AI.DECE delivers cutting-edge AI solutions for financial tasks, data
            analysis, document analysis, intelligent chatbots, and voice agents
            that streamline your business operations and enhance customer
            experiences
          </p>
          <div className="hero-actions">
            <a className="pill-button" href="#contact">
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

        <section className="split-intro section-frame" id="about">
          <div>
            <p className="eyebrow">About AI.DECE</p>
            <h2>
              Building Practical AI
              <br />
              For Business Operations
            </h2>
          </div>
          <div className="about-copy">
            <p>
              Founded in 2024, AI.DECE helps businesses transform financial
              operations with AI-powered solutions. We specialize in financial
              analysis, data and document analysis, intelligent chatbots, and
              voice agents that improve efficiency, customer interactions, and
              decision-making.
            </p>
            <p>
              Driven by a team of AI engineers, financial analysts, data
              analysts, and customer experience specialists, we deliver
              accessible, reliable, and impactful AI solutions for businesses of
              all sizes.
            </p>
          </div>
        </section>

        <section className="advantage-grid section-frame" aria-label="AI.DECE advantages">
          {advantageCards.map(({ icon: Icon, title, copy }) => (
            <article className="advantage-card" key={title}>
              <div className="icon-ring compact">
                <Icon size={24} />
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </section>

        <section
          className="feature-rail"
          id="products"
          aria-label="AI.DECE products"
        >
          <div className="product-heading">
            <p className="eyebrow">Our Products</p>
            <h2>AI Solutions Built Around Your Business</h2>
            <p>
              Comprehensive AI solutions designed to transform your financial
              operations and enhance customer experiences
            </p>
          </div>
          <ProductFeatureCarousel features={featureCards} />
        </section>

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
              Our team is backed by professional certifications across AI,
              software engineering, cyber security, and data-driven automation,
              helping every solution meet practical, secure, and globally
              aligned standards.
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
                  <div
                    className={`certification-logo ${certification.logoTone}`}
                  >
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

        <section className="security section-frame" id="security">
          <p className="eyebrow">Capabilities</p>
          <h2>
            From Analysis To
            <br />
            Customer Interaction
          </h2>
          <div className="security-grid">
            <article className="security-card">
              <div className="icon-ring">
                <BarChart3 size={28} />
              </div>
              <h3>Financial And Data Analysis</h3>
              <p>AI-assisted insight generation for operational and financial decision-making.</p>
            </article>
            <article className="security-card">
              <div className="icon-ring">
                <FileSearch size={28} />
              </div>
              <h3>Document Analysis</h3>
              <p>Extract, classify, summarize, and search business documents with intelligent workflows.</p>
            </article>
            <article className="security-card">
              <div className="icon-ring">
                <Bot size={28} />
              </div>
              <h3>Intelligent Assistants</h3>
              <p>Chatbot and voice agent experiences for smoother customer and internal support.</p>
            </article>
          </div>
        </section>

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
      </main>

      <footer className="site-footer section-frame" id="support">
        <div className="footer-brand">
          <Image
            src="/wallet/logo-transparent-white.png"
            alt="AI.DECE logo"
            width={500}
            height={177}
          />
          <p>
            Transforming financial operations with cutting-edge AI solutions
            for businesses of all sizes.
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
            <a href={href} key={label}>
              {label}
            </a>
          ))}
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          {companyLinks.map(({ label, href }) => (
            <a href={href} key={label}>
              {label}
            </a>
          ))}
        </div>

        <div className="footer-join">
          <h4>Join Us</h4>
          <p>
            Ready to transform your business with AI? Get in touch with our team
            to discover how we can help you achieve your goals.
          </p>
          <a className="footer-contact-line" href="mailto:admin@aidece.com">
            <Mail size={18} />
            admin@aidece.com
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
            <a className="ghost-footer-button" href="#contact">
              Schedule Demo
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 AI.DECE. All Rights Reserved.</span>
          <a href="#contact">Contact AI.DECE</a>
        </div>
      </footer>

      <Network className="network-mark" aria-hidden="true" size={360} />
    </div>
  );
}
