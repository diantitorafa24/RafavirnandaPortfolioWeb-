import { useState } from 'react';
import { Award, Cpu, FileBadge2, FolderGit2 } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { projectsData } from '@/data/projectsData';
import type { PortfolioTab, ProjectItem } from '@/types/portfolio.types';
import { cn } from '@/utils/cn';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';
import { CertificateGrid } from './CertificateGrid';
import { AchievementGrid } from './AchievementGrid';
import { TechStackGrid } from './TechStackGrid';

const TABS: Array<{ id: PortfolioTab; label: string; icon: JSX.Element }> = [
  { id: 'projects', label: 'Projects', icon: <FolderGit2 className="w-4 h-4" /> },
  { id: 'certificates', label: 'Certificates', icon: <FileBadge2 className="w-4 h-4" /> },
  { id: 'achievements', label: 'Achievements', icon: <Award className="w-4 h-4" /> },
  { id: 'tech-stack', label: 'Tech Stack', icon: <Cpu className="w-4 h-4" /> },
];

/**
 * Portfolio section with 4 filter tabs: Projects, Certificates, Achievements, and Tech Stack.
 */
export function PortfolioSection() {
  const [activeTab, setActiveTab] = useState<PortfolioTab>('projects');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="portfolio" className="scroll-mt-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 sm:py-24 space-y-10">
      <SectionHeader
        eyebrow="Portfolio"
        title="Karya & Kompetensi"
        description="Kumpulan proyek pengembangan web, infrastruktur jaringan, sertifikat, dan teknologi yang saya gunakan."
      />

      {/* Tab Navigation */}
      <div
        role="tablist"
        aria-label="Kategori Portfolio"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200',
                isActive
                  ? 'bg-[#3B82F6] text-white border-blue-400/30 shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                  : 'bg-[#0B1120]/70 text-slate-300 hover:text-white border-white/10 hover:border-blue-400/30'
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel */}
      <div role="tabpanel">
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
            ))}
          </div>
        )}
        {activeTab === 'certificates' && <CertificateGrid />}
        {activeTab === 'achievements' && <AchievementGrid />}
        {activeTab === 'tech-stack' && <TechStackGrid />}
      </div>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
