import { useState } from 'react';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio.types';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

/**
 * Individual project card with graceful image fallback and detail trigger.
 */
export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-[#0B1120]/80 backdrop-blur-md border border-white/10 hover:border-blue-400/40 rounded-2xl overflow-hidden flex flex-col transition-all duration-200">
      <div className="relative aspect-video bg-slate-900/80 border-b border-white/5 overflow-hidden">
        {!imgError ? (
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 to-[#070D1F] text-slate-400">
            <FolderGit2 className="w-8 h-8 text-blue-400/70" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              {project.year}
            </span>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-slate-100 group-hover:text-blue-300 transition-colors">
              {project.title}
            </h3>
            <span className="font-mono text-xs text-slate-500 shrink-0">{project.year}</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-slate-900/90 border border-white/10 font-mono text-[11px] text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
