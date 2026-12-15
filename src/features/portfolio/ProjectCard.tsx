import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useCardTilt } from '@/hooks/useCardTilt';
import type { ProjectItem } from '@/types/portfolio.types';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  /** Grid position for staggered scroll reveal. */
  index?: number;
  /** Render as a wide 2-column horizontal spotlight card on desktop. */
  featured?: boolean;
}

/**
 * Selected Works card with slight zoom, tilt spotlight, and optional wide featured layout.
 */
export function ProjectCard({
  project,
  onSelect,
  index = 0,
  featured = false,
}: ProjectCardProps) {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const tilt = useCardTilt(6);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: 'easeOut' }}
      ref={tilt.ref}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className={`tilt-card relative group flex flex-col h-full glass-panel hover-card-lift rounded-2xl overflow-hidden ${
        project.isFeatured || featured ? 'gradient-border-featured' : ''
      } ${featured ? 'md:col-span-2 lg:col-span-2' : ''}`}
    >
      <div className="spotlight-glow" aria-hidden="true" />
      <div className={`relative z-[2] h-full ${featured ? 'grid grid-cols-1 md:grid-cols-12' : 'flex flex-col'}`}>
      <div
        className={`relative overflow-hidden bg-text-secondary/5 ${
          featured
            ? 'md:col-span-6 aspect-[16/10] md:aspect-auto md:min-h-[280px] border-b md:border-b-0 md:border-r border-text-secondary/10'
            : 'aspect-[16/10] border-b border-text-secondary/10'
        }`}
      >
        {!imgError ? (
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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

      <div className={`p-6 flex-1 flex flex-col justify-between gap-5 ${featured ? 'md:col-span-6 md:p-7' : ''}`}>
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
            <span>{t('Lihat Detail', 'View Details')}</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>
      </div>
      </div>
    </motion.article>
  );
}
