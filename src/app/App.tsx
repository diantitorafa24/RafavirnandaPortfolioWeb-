import { Preloader } from '@/components/layout/Preloader';
import { ThemeBackground } from '@/components/layout/ThemeBackground';
import { CrackedGlassOverlay } from '@/components/layout/CrackedGlassOverlay';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/features/hero/HeroSection';
import { AboutSection } from '@/features/about/AboutSection';
import { TechStackSection } from '@/features/techstack/TechStackSection';
import { ExperienceSection } from '@/features/experience/ExperienceSection';
import { ProjectsSection } from '@/features/portfolio/ProjectsSection';
import { CertificatesSection } from '@/features/certificates/CertificatesSection';
import { ServicesSection } from '@/features/services/ServicesSection';
import { ContactSection } from '@/features/contact/ContactSection';

export function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip flex flex-col text-text-primary">
      <ThemeBackground />
      <CrackedGlassOverlay />
      <Preloader />
      <Navbar />

      <main className="relative z-[5] flex-1">
        <HeroSection />
        <AboutSection />
        <TechStackSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificatesSection />
        <ServicesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
