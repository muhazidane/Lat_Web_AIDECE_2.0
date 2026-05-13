import AboutSection from "@/Sections/AboutSection";
import CertificationsSection from "@/Sections/CertificationsSection";
import ContactSection from "@/Sections/ContactSection";
import DifferenceSection from "@/Sections/DifferenceSection";
import FooterSection from "@/Sections/FooterSection";
import HeroSection from "@/Sections/HeroSection";
import ProductsSection from "@/Sections/ProductsSection";
import SiteHeader from "@/components/SiteHeader";

export default function Home() {
  return (
    <div className="wallet-page" id="top">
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
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <DifferenceSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <FooterSection />
    </div>
  );
}
