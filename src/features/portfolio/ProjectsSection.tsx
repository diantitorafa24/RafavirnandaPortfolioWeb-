import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { localizeProject } from '@/data/enTranslations';
import { projectsData } from '@/data/projectsData';
import type { ProjectItem } from '@/types/portfolio.types';
import { cn } from '@/utils/cn';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectsSectionProps {
  projects?: ProjectItem[];
}

/**
 * Selected Works / Projects section with category filter and search.
 */
export function ProjectsSection({ projects = projectsData }: ProjectsSectionProps) {
  const { lang, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const localizedProjects = useMemo(
    () => projects.map((p) => localizeProject(p, lang)),
    [projects, lang]
  );

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(localizedProjects.map((p) => p.category.trim()).filter(Boolean))
    );
    return ['All', ...unique];
  }, [localizedProjects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return localizedProjects.filter((p) => {
      const matchCat = activeCategory === 'All' || p.category.trim() === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.techStack.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [localizedProjects, activeCategory, query]);

  return (
    <section
      id="projects"
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-16 md:py-24 px-6 md:px-12"
    >
      <SectionHeader
        eyebrow={t('Portofolio', 'Portfolio')}
        title={t('Karya Pilihan', 'Selected Works')}
      />

      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors',
                  active
                    ? 'bg-text-primary text-background border-text-primary'
                    : 'glass-panel text-text-secondary hover:text-text-primary border-text-secondary/20'
                )}
              >
                {cat === 'All' ? t('Semua', 'All') : cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('Cari proyek atau tech...', 'Search projects or tech...')}
            className="w-full pl-9 pr-3 py-2 rounded-xl glass-panel text-xs text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-text-primary/50"
          />
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center text-sm text-text-secondary">
          {t('Tidak ada proyek yang cocok dengan filter.', 'No projects match the current filter.')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
              index={idx}
              featured={idx === 0 && activeCategory === 'All' && !query.trim() && filteredProjects.length >= 2}
            />
          ))}
        </div>
      )}

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
