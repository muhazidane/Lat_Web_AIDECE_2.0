import {
  BadgeCheck,
  BrainCircuit,
  Clock,
  Cpu,
  Facebook,
  Instagram,
  LifeBuoy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Settings2,
  ShieldCheck,
  Trophy,
  Youtube,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ProductDemo = {
  src: string;
  badge: string;
};

export type ProductFeature = {
  title: string;
  copy: string;
  points: string[];
  demos: ProductDemo[];
};

export type IconCard = {
  icon: LucideIcon;
  title: string;
  copy: string;
};

export type CertificationCard = {
  name: string;
  field: string;
  logo: string;
  logoTone: string;
};

export type ContactCard = {
  icon: LucideIcon;
  title: string;
  detail: string;
};

export const featureCards: ProductFeature[] = [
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
      { src: "/product-demos/report-chatbot-diagram.png", badge: "Report Simulation Diagram" },
      { src: "/product-demos/report-chatbot-excel.png", badge: "Report Simulation Excel" },
      { src: "/product-demos/report-chatbot-excel2.png", badge: "Excel Field Output" },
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
      { src: "/product-demos/mastering-document-grouping.png", badge: "AI Grouping Document" },
      { src: "/product-demos/mastering-document-searching.png", badge: "AI Smart Searching" },
      { src: "/product-demos/mastering-document-chatbot.png", badge: "AI Smart Chatbot" },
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

export const getProductId = (title: string) =>
  `product-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;

export const differenceCards: IconCard[] = [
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
    copy: "Smart AI solutions that operate in real time to automate processes, analyze information accurately, and adapt dynamically to your unique business needs and operational challenges.",
  },
];

export const certificationCards: CertificationCard[] = [
  { name: "AI Labs", field: "Artificial Intelligence", logo: "/certifications/aiLabs-certifications.png", logoTone: "square-native" },
  { name: "BNSP Indonesia", field: "Professional Competency", logo: "/certifications/bnsp-certifications.png", logoTone: "transparent-blue" },
  { name: "C++ Institute", field: "Software Engineering", logo: "/certifications/cpp-certifications.png", logoTone: "square-native" },
  { name: "Python Institute", field: "Programming And Automation", logo: "/certifications/pythonInstitute-certifications.png", logoTone: "transparent-blue" },
  { name: "Suzhou University", field: "International AI Training", logo: "/certifications/suzhou-certifications.webp", logoTone: "transparent-blue" },
];

export const contactCards: ContactCard[] = [
  {
    icon: MapPin,
    title: "Visit Us",
    detail: "Fatmawati Mas, Jl. RS. Fatmawati Raya No.329, RT.3/RW.10, Cilandak Bar., Kec. Cilandak, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12430",
  },
  { icon: Phone, title: "Call Us", detail: "+62 822-3836-6883" },
  { icon: Mail, title: "Email Us", detail: "admin@aidece.ai" },
  { icon: Clock, title: "Business Hours", detail: "Mon - Fri: 09:30 AM - 06:30 PM" },
];

export const solutionLinks = [
  { label: "AI Reporting", href: "#product-ai-reporting" },
  { label: "AI Document Mastering", href: "#product-ai-document-mastering" },
  { label: "AI Document Reading", href: "#product-ai-document-reading" },
  { label: "Grobotik - AI Smart Chatbot", href: "#product-grobotik-ai-smart-chatbot" },
  { label: "AI Voice Agent", href: "#product-ai-voice-agent" },
];

export const companyLinks = [
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why Choose Us", href: "#difference" },
  { label: "Contact Us", href: "#contact" },
];

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/ai.dece?igsh=ajN1bDVyeGVtZjZw", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/login", icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/", icon: Youtube },
];

export const sectionIcons = {
  BadgeCheck,
  MessageCircle,
  Trophy,
};
