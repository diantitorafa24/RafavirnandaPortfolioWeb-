import { CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Modal } from '@/components/ui/Modal';
import type { ProjectItem } from '@/types/portfolio.types';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Accessible modal displaying full project details, features, tech stack, and links.
 */
export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { t } = useLanguage();

  return (
    <Modal isOpen={project !== null} onClose={onClose} title={project?.title ?? ''}>
      {project && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-text-primary text-background font-mono text-xs font-semibold">
              {project.status}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-thirdary border border-text-secondary/15 font-mono text-xs text-text-secondary">
              {project.category} &bull; {project.year}
            </span>
          </div>

          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {project.fullDescription}
          </p>

          {project.features.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-mono text-xs uppercase tracking-widest text-text-secondary font-bold">
                {t('Fitur Utama', 'Key Highlights')}
              </h4>
              <ul className="space-y-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-text-primary"
                  >
                    <CheckCircle2 className="w-4 h-4 text-text-secondary shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-thirdary border border-text-secondary/15 font-mono text-xs text-text-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-text-primary text-background text-sm font-bold hover:opacity-90 transition-opacity"
              >
                <span>{t('Demo Langsung', 'Live Demo')}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-thirdary border border-text-secondary/20 text-text-primary text-sm font-bold hover:border-text-primary transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>{t('Repositori', 'Repository')}</span>
              </a>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
