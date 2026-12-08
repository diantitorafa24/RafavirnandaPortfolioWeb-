import {
  Activity,
  Bot,
  Cable,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layout,
  Network,
  Palette,
  Router,
  Server,
  Sheet,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { techStackData } from '@/data/techStackData';

function renderSkillIcon(iconName: string) {
  const cls = 'w-10 h-10 text-text-primary tech-icon-img';
  switch (iconName) {
    case 'Router':
      return <Router className={cls} />;
    case 'Activity':
      return <Activity className={cls} />;
    case 'Wrench':
      return <Wrench className={cls} />;
    case 'Network':
      return <Network className={cls} />;
    case 'Server':
      return <Server className={cls} />;
    case 'Cable':
      return <Cable className={cls} />;
    case 'Cpu':
      return <Cpu className={cls} />;
    case 'Code2':
      return <Code2 className={cls} />;
    case 'FileCode2':
      return <FileCode2 className={cls} />;
    case 'Layout':
      return <Layout className={cls} />;
    case 'Palette':
      return <Palette className={cls} />;
    case 'Database':
      return <Database className={cls} />;
    case 'Globe':
      return <Globe className={cls} />;
    case 'Workflow':
      return <Workflow className={cls} />;
    case 'Bot':
      return <Bot className={cls} />;
    case 'GitBranch':
      return <GitBranch className={cls} />;
    case 'Terminal':
      return <Terminal className={cls} />;
    case 'Sheet':
      return <Sheet className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

/**
 * My Tech Stack section matching ryhar.my.id's infinite horizontal marquee scroll.
 */
export function TechStackSection() {
  const marqueeItems = [...techStackData, ...techStackData];

  return (
    <section
      id="techstack"
      className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-text-secondary/10 overflow-hidden"
    >
      <div className="px-6 md:px-12">
        <SectionHeader eyebrow="Skills & Tools" title="My Tech Stack" />
      </div>

      {/* Infinite Marquee Row */}
      <div className="relative w-full overflow-hidden py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent z-10"
        />

        <div className="flex gap-6 animate-infinite-scroll">
          {marqueeItems.map((tech, index) => (
            <div
              key={`${tech.id}-${index}`}
              className="w-40 sm:w-44 shrink-0 flex flex-col items-center justify-center p-6 bg-thirdary/20 hover:bg-thirdary/50 border border-text-secondary/10 hover:border-text-primary/50 rounded-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-12 h-12 mb-4 flex items-center justify-center pointer-events-none">
                {renderSkillIcon(tech.iconName)}
              </div>
              <span className="text-xs sm:text-sm font-bold text-text-primary text-center leading-snug">
                {tech.name}
              </span>
              <span className="text-[10px] font-mono text-text-secondary text-center mt-1">
                {tech.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
