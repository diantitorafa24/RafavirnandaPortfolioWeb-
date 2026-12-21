import { useMemo, useState } from 'react';
import { Code2, Search, Server } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { localizeProject } from '@/data/enTranslations';
import { fieldProjectsData, type FieldProjectItem } from '@/data/fieldProjectsData';
import { projectsData } from '@/data/projectsData';
import type { ProjectItem } from '@/types/portfolio.types';
import { cn } from '@/utils/cn';
import { FieldProjectsGrid } from './FieldProjectsGrid';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectsSectionProps {
  projects?: ProjectItem[];
}

function isFieldProjectCategory(category: string): boolean {
  const c = category.trim().toLowerCase();
  return c === 'proyek lapangan' || c === 'field project';
}

/**
 * Portfolio section uniting Karya (Web/Automation works) and Proyek (Field/NOC deployments)
 * under two clean sub-menus on the same page.
 */
export function ProjectsSection({ projects = projectsData }: ProjectsSectionProps) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'works' | 'field'>('works');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const { workItems, fieldItems } = useMemo(() => {
    const works: ProjectItem[] = [];
    const dynamicField: FieldProjectItem[] = [];

    for (const item of projects) {
      if (isFieldProjectCategory(item.category)) {
        const resp =
          item.features.length > 0
            ? item.features
            : item.fullDescription
              ? item.fullDescription.split('\n').map((s) => s.trim()).filter(Boolean)
              : [];
        dynamicField.push({
          id: item.id,
          client: item.title,
          locationId: item.status || 'Indonesia',
          locationEn: item.status || 'Indonesia',
          scopeId: item.shortDescription,
          scopeEn: item.shortDescription,
          technologies: item.techStack,
          responsibilitiesId: resp,
          responsibilitiesEn: resp,
        });
      } else {
        works.push(localizeProject(item, lang));
      }
    }

    return {
      workItems: works,
      fieldItems: [...dynamicField, ...fieldProjectsData],
    };
  }, [projects, lang]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(workItems.map((p) => p.category.trim()).filter(Boolean)));
    return ['All', ...unique];
  }, [workItems]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return workItems.filter((p) => {
      const matchCat = activeCategory === 'All' || p.category.trim() === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.techStack.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [workItems, activeCategory, query]);

  return (
    <section
      id="projects"
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-16 md:py-24 px-6 md:px-12"
    >
      <SectionHeader
        eyebrow={t('Portofolio', 'Portfolio')}
        title={
          activeTab === 'works'
            ? t('Karya Pilihan', 'Selected Works')
            : t('Portofolio Proyek', 'Field Projects')
        }
        subtitle={
          activeTab === 'works'
            ? t(
                'Pengembangan website, aplikasi, dan automasi workflow yang telah dibangun.',
                'Web development, applications, and workflow automation systems built.'
              )
            : t(
                'Implementasi jaringan lapangan, migrasi server, dan instalasi infrastruktur yang telah diselesaikan.',
                'Field network deployments, server migrations, and physical infrastructure installations completed.'
              )
        }
        className="mb-8 md:mb-10"
      />

      {/* Centered dual menu switcher: Karya vs Proyek Lapangan */}
      <div className="flex justify-center mb-10">
        <div
          role="tablist"
          aria-label={t('Pilih kategori portofolio', 'Select portfolio view')}
          className="inline-flex p-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'works'}
            onClick={() => setActiveTab('works')}
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all',
              activeTab === 'works'
                ? 'bg-[#0B1D39] dark:bg-white text-white dark:text-[#0B1D39] shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1D39] dark:hover:text-white'
            )}
          >
            <Code2 className="w-4 h-4" />
            <span>{t('Karya', 'Works')}</span>
            <span className="font-mono text-[10px] opacity-75">({workItems.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'field'}
            onClick={() => setActiveTab('field')}
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all',
              activeTab === 'field'
                ? 'bg-[#F97316] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1D39] dark:hover:text-white'
            )}
          >
            <Server className="w-4 h-4" />
            <span>{t('Proyek', 'Projects')}</span>
            <span className="font-mono text-[10px] opacity-75">({fieldItems.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'works' ? (
        <>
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
                placeholder={t('Cari karya atau tech...', 'Search works or tech...')}
                className="w-full pl-9 pr-3 py-2 rounded-xl glass-panel text-xs text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-text-primary/50"
              />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="glass-panel rounded-2xl p-10 text-center text-sm text-text-secondary">
              {t('Tidak ada karya yang cocok dengan filter.', 'No works match the current filter.')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  index={idx}
                  featured={
                    idx === 0 &&
                    activeCategory === 'All' &&
                    !query.trim() &&
                    filteredProjects.length >= 2
                  }
                />
              ))}
            </div>
          )}

          <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </>
      ) : (
        <FieldProjectsGrid items={fieldItems} />
      )}
    </section>
  );
}
