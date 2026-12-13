import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { projectsData } from '@/data/projectsData';
import type { ProjectItem } from '@/types/portfolio.types';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectsSectionProps {
  projects?: ProjectItem[];
}

/**
 * Selected Works / Projects section matching ryhar.my.id.
 */
export function ProjectsSection({ projects = projectsData }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-24 md:py-32 px-6 md:px-12 border-t border-text-secondary/10"
    >
      <SectionHeader eyebrow="Portfolio" title="Selected Works" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={setSelectedProject}
            index={idx}
          />
        ))}
      </div>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
