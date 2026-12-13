import { Suspense, lazy, useEffect, useState } from 'react';
import { Preloader } from '@/components/layout/Preloader';
import { ThemeBackground } from '@/components/layout/ThemeBackground';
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
import { usePortfolioContent } from '@/hooks/usePortfolioContent';
import { trackPageVisit } from '@/services/visitService';

const AdminPage = lazy(() => import('@/features/admin/AdminPage'));

export function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.pathname === '/admin'
  );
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
    <div className="relative min-h-screen overflow-x-clip flex flex-col text-text-primary">
      <ThemeBackground />
      <Preloader />
      <Navbar />

      <main className="relative z-10 flex-1">
        <HeroSection
          heroAvatarUrl={heroAvatarUrl}
          shortName={shortName}
          heroBio={heroBio}
          cvUrl={cvUrl}
          projectsCount={projects.length}
          skillsCount={skills.length}
        />
        <AboutSection
          aboutAvatarUrl={aboutAvatarUrl}
          whoAmI={whoAmI}
          myApproach={myApproach}
          statusText={statusText}
        />
        <TechStackSection skills={skills} />
        <ExperienceSection experiences={experiences} />
        <ProjectsSection projects={projects} />
        <CertificatesSection certificates={certificates} />
        <ServicesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
