import {
  Box,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  HardDrive,
  Network,
  Palette,
  Router,
  Server,
  Terminal,
  Zap,
} from 'lucide-react';
import { techStackData } from '@/data/techStackData';

function renderTechIcon(iconName: string) {
  const cls = 'w-5 h-5 text-blue-400';
  switch (iconName) {
    case 'Code2':
      return <Code2 className={cls} />;
    case 'FileCode2':
      return <FileCode2 className={cls} />;
    case 'Palette':
      return <Palette className={cls} />;
    case 'Box':
      return <Box className={cls} />;
    case 'Server':
      return <Server className={cls} />;
    case 'Database':
      return <Database className={cls} />;
    case 'HardDrive':
      return <HardDrive className={cls} />;
    case 'Router':
      return <Router className={cls} />;
    case 'Network':
      return <Network className={cls} />;
    case 'Terminal':
      return <Terminal className={cls} />;
    case 'GitBranch':
      return <GitBranch className={cls} />;
    case 'Zap':
      return <Zap className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

/**
 * Displays mastered technologies with category labels.
 */
export function TechStackGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {techStackData.map((tech) => (
        <div
          key={tech.id}
          className="bg-[#0B1120]/80 backdrop-blur-md border border-white/10 hover:border-blue-400/35 rounded-2xl p-4 flex items-center gap-3.5 transition-colors"
        >
          <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-400/20 shrink-0">
            {renderTechIcon(tech.iconName)}
          </div>
          <div className="min-w-0">
            <p className="font-display font-semibold text-sm text-slate-100 truncate">
              {tech.name}
            </p>
            <p className="font-mono text-[11px] text-slate-500 truncate">{tech.category}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
