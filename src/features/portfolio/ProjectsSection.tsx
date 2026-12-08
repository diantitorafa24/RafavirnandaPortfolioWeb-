import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { projectsData } from '@/data/projectsData';
import type { ProjectItem } from '@/types/portfolio.types';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';

/**
 * Selected Works / Projects section matching ryhar.my.id.
 */
export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="scroll-mt-20 w-full max-w-7xl mx-auto py-20 md:py-28 px-6 md:px-12 bg-background border-t border-text-secondary/10"
    >
      <SectionHeader eyebrow="Portfolio" title="Selected Works" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
        ))}
      </div>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
