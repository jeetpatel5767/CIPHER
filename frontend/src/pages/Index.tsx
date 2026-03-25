import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FeatureImage from "@/components/FeatureImage";
import TechStack from "@/components/TechStack";
import ServicesSection from "@/components/ServicesSection";
import UseCaseSection from "@/components/UseCaseSection";
import CapabilitiesStrip from "@/components/CapabilitiesStrip";
import TeamSection from "@/components/TeamSection";
import CTASection from "@/components/CTASection";
import FooterVideo from "@/components/FooterVideo";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center">
      <Navbar />
      <main className="w-[98%] max-w-8xl flex flex-col gap-0 pt-24">
        <HeroSection />
        <AboutSection />
        <FeatureImage />
        <TechStack />
        <CapabilitiesStrip />
        <ServicesSection />
        <UseCaseSection />
        <TeamSection />
        <CTASection />
        {/* <FooterVideo /> */}
        <FooterSection />
      </main>
    </div>
  );
};

export default Index;
