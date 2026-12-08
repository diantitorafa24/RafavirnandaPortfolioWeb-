import { CosmicBackground } from '@/components/layout/CosmicBackground';
import { FloatingNavbar } from '@/components/layout/FloatingNavbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/features/hero/HeroSection';
import { AboutSection } from '@/features/about/AboutSection';
import { PortfolioSection } from '@/features/portfolio/PortfolioSection';
import { ContactSection } from '@/features/contact/ContactSection';

export function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden flex flex-col text-[#F8FAFC]">
      <CosmicBackground />
      <FloatingNavbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <PortfolioSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
