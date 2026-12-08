import { useState } from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio.types';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

/**
 * Monochrome project card matching ryhar.my.id Selected Works grid.
 */
export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-bg-project-card border border-text-secondary/15 hover:border-text-primary/40 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-5px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_40px_-5px_rgba(255,255,255,0.05)]">
      <div className="relative aspect-video bg-thirdary border-b border-text-secondary/10 overflow-hidden">
        {!imgError ? (
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-text-secondary">
            <FolderGit2 className="w-8 h-8" />
            <span className="font-mono text-[11px] uppercase tracking-wider">
              {project.category}
            </span>
          </div>
        )}

        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-background/90 backdrop-blur-sm border border-text-secondary/15 font-mono text-[11px] font-semibold text-text-primary">
          {project.status}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-text-secondary">{project.category}</span>
            <span className="font-mono text-xs text-text-secondary">{project.year}</span>
          </div>
          <h3 className="text-lg font-bold text-text-primary leading-snug">{project.title}</h3>
          <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-background border border-text-secondary/15 font-mono text-[11px] text-text-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-text-primary hover:opacity-75 transition-opacity"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
