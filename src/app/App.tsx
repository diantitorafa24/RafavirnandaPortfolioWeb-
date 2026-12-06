import { CosmicBackground } from '@/components/layout/CosmicBackground';
import { FloatingNavbar } from '@/components/layout/FloatingNavbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { HeroSection } from '@/features/hero/HeroSection';
import { profileData } from '@/data/profileData';

export function App() {
  return (
    <div className="relative min-h-screen flex flex-col text-[#F8FAFC]">
      <CosmicBackground />
      <FloatingNavbar />

      <main className="flex-1">
        <HeroSection />

        <section id="about" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-24">
          <SectionHeader
            eyebrow="About Me"
            title={profileData.aboutGreeting}
            description={profileData.aboutParagraphs[0]}
          />
        </section>

        <section id="portfolio" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-24">
          <SectionHeader
            eyebrow="Portfolio"
            title="Karya & Pengalaman"
            description="Bagian proyek, sertifikat, pencapaian, dan tech stack akan dibangun pada fase berikutnya."
          />
        </section>

        <section id="contact" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-24">
          <SectionHeader
            eyebrow="Contact"
            title="Hubungi & Komentar"
            description="Form kontak dan kolom komentar real-time Supabase akan dibangun pada fase berikutnya."
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
