import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CoreCompetenciesSection } from "@/components/sections/CoreCompetenciesSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { BlogSection } from "@/components/sections/BlogSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <PhilosophySection />
        <ServicesSection />
        <CoreCompetenciesSection />
        <CtaSection />
      </main>
      <BlogSection />
      <Footer />
    </>
  );
}
