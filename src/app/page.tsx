import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ProcessSection } from "@/components/ProcessSection";
import { ImageBreakSection } from "@/components/ImageBreakSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection showViewAllCta limit={6} />
        <PhilosophySection />
        <ProcessSection />
        <ImageBreakSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
