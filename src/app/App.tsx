import { Suspense, lazy, useEffect, useState } from 'react';
import { Preloader } from '@/components/layout/Preloader';
import { ThemeBackground } from '@/components/layout/ThemeBackground';
import { GrainOverlay } from '@/components/layout/GrainOverlay';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { ScrollSectionRail } from '@/components/ui/ScrollSectionRail';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { CommandTerminalModal } from '@/components/ui/CommandTerminalModal';
import { KonamiToast } from '@/components/ui/KonamiToast';
import { useKonamiMode } from '@/hooks/useKonamiMode';
import { LanguageProvider } from '@/context/LanguageContext';
import { HeroSection } from '@/features/hero/HeroSection';
import { KeyMetricsStrip } from '@/features/hero/KeyMetricsStrip';
import { fieldProjectsData } from '@/data/fieldProjectsData';
import { AboutSection } from '@/features/about/AboutSection';
import { TechStackSection } from '@/features/techstack/TechStackSection';
import { ExperienceSection } from '@/features/experience/ExperienceSection';
import { ProjectsSection } from '@/features/portfolio/ProjectsSection';
import { CertificatesSection } from '@/features/certificates/CertificatesSection';
import { ServicesSection } from '@/features/services/ServicesSection';
import { SupportSection } from '@/features/support/SupportSection';
import { ContactSection } from '@/features/contact/ContactSection';
import { usePortfolioContent } from '@/hooks/usePortfolioContent';
import { trackPageVisit } from '@/services/visitService';

const AdminPage = lazy(() => import('@/features/admin/AdminPage'));

export function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.pathname === '/admin'
  );
  const [terminalOpen, setTerminalOpen] = useState(false);
  const konamiActive = useKonamiMode();
  const {
    heroAvatarUrl,
    aboutAvatarUrl,
    shortName,
    heroBio,
    whoAmI,
    myApproach,
    statusText,
    cvUrl,
    projects,
    certificates,
    experiences,
    skills,
  } = usePortfolioContent();

  useEffect(() => {
    const onPopState = () => setIsAdminRoute(window.location.pathname === '/admin');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!isAdminRoute) {
      void trackPageVisit();
    }
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAdminRoute]);

  const navigateTo = (path: '/' | '/admin') => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setIsAdminRoute(path === '/admin');
      window.scrollTo({ top: 0 });
    }
  };

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-background text-sm text-text-secondary">
            Memuat Admin Dashboard...
          </div>
        }
      >
        <AdminPage onNavigateHome={() => navigateTo('/')} />
      </Suspense>
    );
  }

  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-x-clip flex flex-col text-text-primary">
        <ScrollProgressBar />
        <ScrollSectionRail />
        <ThemeBackground />
        <GrainOverlay />
        <Preloader />
        <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

        <main className="relative z-10 flex-1">
          <HeroSection
            heroAvatarUrl={heroAvatarUrl}
            shortName={shortName}
            heroBio={heroBio}
            cvUrl={cvUrl}
            projectsCount={projects.length}
            skillsCount={skills.length}
          />
          <KeyMetricsStrip
            totalProjectsCount={projects.length + fieldProjectsData.length}
            skillsCount={skills.length}
            certificatesCount={certificates.length}
            experiencesCount={experiences.length}
          />
          <SectionDivider />
          <AboutSection
            aboutAvatarUrl={aboutAvatarUrl}
            whoAmI={whoAmI}
            myApproach={myApproach}
            statusText={statusText}
          />
          <SectionDivider />
          <TechStackSection skills={skills} />
          <SectionDivider />
          <ExperienceSection experiences={experiences} />
          <SectionDivider />
          <ProjectsSection projects={projects} />
          <SectionDivider />
          <CertificatesSection certificates={certificates} />
          <SectionDivider />
          <ServicesSection />
          <SectionDivider />
          <SupportSection />
          <SectionDivider />
          <ContactSection />
        </main>

        <Footer />
        <CommandTerminalModal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          cvUrl={cvUrl ?? undefined}
        />
        <KonamiToast active={konamiActive} />
      </div>
    </LanguageProvider>
  );
}

export default App;
