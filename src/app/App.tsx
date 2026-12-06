import { CosmicBackground } from '@/components/layout/CosmicBackground';
import { FloatingNavbar } from '@/components/layout/FloatingNavbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { HeroSection } from '@/features/hero/HeroSection';
import { AboutSection } from '@/features/about/AboutSection';
import { PortfolioSection } from '@/features/portfolio/PortfolioSection';

export function App() {
  return (
    <div className="relative min-h-screen flex flex-col text-[#F8FAFC]">
      <CosmicBackground />
      <FloatingNavbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <PortfolioSection />

        <section id="contact" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-24">
          <SectionHeader
            eyebrow="Contact"
            title="Hubungi & Komentar"
            description="Form kontak dan kolom komentar real-time Supabase akan dibangun pada Fase 5."
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
