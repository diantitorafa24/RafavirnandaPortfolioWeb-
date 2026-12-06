import { CosmicBackground } from '@/components/layout/CosmicBackground';
import { FloatingNavbar } from '@/components/layout/FloatingNavbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { profileData } from '@/data/profileData';

export function App() {
  return (
    <div className="relative min-h-screen flex flex-col text-[#F8FAFC]">
      <CosmicBackground />
      <FloatingNavbar />

      <main className="flex-1">
        <section
          id="home"
          className="scroll-mt-24 min-h-screen max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16 flex items-center"
        >
          <div className="space-y-4 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
              {profileData.roles.join(' • ')}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight bg-gradient-to-r from-blue-400 via-blue-200 to-white bg-clip-text text-transparent">
              {profileData.shortName}
            </h1>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
              {profileData.heroBio}
            </p>
          </div>
        </section>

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
