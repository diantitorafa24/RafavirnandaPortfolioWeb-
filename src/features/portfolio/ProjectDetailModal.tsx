import { ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import type { ProjectItem } from '@/types/portfolio.types';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Accessible modal displaying full project description, key features, tech stack, and external links.
 */
export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  return (
    <Modal isOpen={project !== null} onClose={onClose} title={project?.title ?? ''}>
      {project && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-blue-500/15 border border-blue-400/25 font-mono text-xs text-blue-300">
              {project.year}
            </span>
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-slate-900 border border-white/10 font-mono text-xs text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {project.fullDescription}
          </p>

          {project.features.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
                Fitur Utama
              </h4>
              <ul className="space-y-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-100 text-sm font-medium transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>Repository</span>
              </a>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
