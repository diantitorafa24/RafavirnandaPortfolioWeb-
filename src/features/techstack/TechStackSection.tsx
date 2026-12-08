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
import type { TechStackItem } from '@/types/portfolio.types';

function renderSkillIcon(iconName: string) {
  const cls = 'w-5 h-5 text-text-primary';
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

const CATEGORIES: TechStackItem['category'][] = [
  'Networking & Infrastructure',
  'Web Development',
  'Automation & Tools',
];

/**
 * My Tech Stack section matching ryhar.my.id grouped by domain.
 */
export function TechStackSection() {
  return (
    <section
      id="techstack"
      className="scroll-mt-20 w-full max-w-7xl mx-auto py-20 md:py-28 px-6 md:px-12 bg-background border-t border-text-secondary/10"
    >
      <SectionHeader eyebrow="Skills & Tools" title="My Tech Stack" />

      <div className="flex flex-col gap-12">
        {CATEGORIES.map((category) => {
          const items = techStackData.filter((item) => item.category === category);
          return (
            <div key={category} className="space-y-5">
              <h3 className="text-lg font-bold text-text-primary">{category}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {items.map((tech) => (
                  <div
                    key={tech.id}
                    className="flex items-center gap-3.5 p-4 rounded-2xl bg-thirdary/60 border border-text-secondary/15 hover:border-text-primary/40 hover:-translate-y-0.5 transition-all"
                  >
                    <div className="p-2.5 rounded-xl bg-background border border-text-secondary/15 shrink-0">
                      {renderSkillIcon(tech.iconName)}
                    </div>
                    <span className="text-sm font-semibold text-text-primary leading-snug">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
