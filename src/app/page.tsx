import HeroSection from "@/Sections/hero-section";
import AboutSection from "@/Sections/about-section";
import ProductsSection from "@/Sections/products-section";
import DifferenceSection from "@/Sections/difference-section";
import ContactSection from "@/Sections/contact-section";
import CertificationsSection from "@/Sections/certifications-section";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <DifferenceSection />
      <CertificationsSection />
      <ContactSection />
    </div>
  );
}
