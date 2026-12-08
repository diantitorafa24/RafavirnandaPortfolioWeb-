import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio.types';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

/**
 * Selected Works card matching ryhar.my.id with diagonal shine overlay and 16:10 preview.
 */
export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, filter: 'blur(10px)', y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
      className="relative group flex flex-col h-full glass-panel rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-text-primary/50"
    >
      {/* Animated diagonal glass shine sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
        style={{
          background:
            'linear-gradient(-45deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)',
        }}
      />

      <div className="relative overflow-hidden aspect-[16/10] bg-text-secondary/5 border-b border-text-secondary/10">
        {!imgError ? (
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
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
                className="px-2.5 py-1 rounded-lg bg-thirdary/50 border border-text-secondary/10 font-mono text-[11px] text-text-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-text-primary hover:opacity-80 transition-all"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
