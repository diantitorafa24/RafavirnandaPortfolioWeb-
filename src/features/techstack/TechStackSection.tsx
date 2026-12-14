import { motion } from 'framer-motion';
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
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useCardTilt } from '@/hooks/useCardTilt';
import { techStackData } from '@/data/techStackData';
import { TechMarquee } from './TechMarquee';
import type { TechStackItem } from '@/types/portfolio.types';

function renderSkillIcon(iconName: string) {
  const cls = 'w-9 h-9 text-text-primary tech-icon-img';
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

const GROUPS: Array<{
  category: TechStackItem['category'];
  titleId: string;
  titleEn: string;
  descId: string;
  descEn: string;
}> = [
  {
    category: 'Networking & Infrastructure',
    titleId: 'Jaringan & ISP',
    titleEn: 'Networking & ISP',
    descId:
      'Monitoring jaringan pelanggan via MikroTik Winbox, manajemen ODP/ONT, hingga instalasi kabel LAN & fiber optic.',
    descEn:
      'Customer network monitoring via MikroTik Winbox, ODP/ONT management, and LAN & fiber optic cabling.',
  },
  {
    category: 'Web Development',
    titleId: 'Pengembangan Web',
    titleEn: 'Web Development',
    descId:
      'Membangun antarmuka responsif dan backend terstruktur menggunakan PHP, Laravel, JavaScript, dan MySQL.',
    descEn:
      'Building responsive interfaces and structured backends using PHP, Laravel, JavaScript, and MySQL.',
  },
  {
    category: 'Automation & Tools',
    titleId: 'Automasi & Tools',
    titleEn: 'Automation & Tools',
    descId:
      'Otomasi alur kerja dengan n8n & Telegram Bot API serta pengelolaan kode menggunakan Git dan GitHub.',
    descEn:
      'Workflow automation with n8n & Telegram Bot API, alongside version control using Git and GitHub.',
  },
];

interface TechStackSectionProps {
  skills?: TechStackItem[];
}

/**
 * My Tech Stack section matching ryhar.my.id's 2-column grouped layout
 * with futuristic frosted-glass skill cards.
 */
export function TechStackSection({ skills = techStackData }: TechStackSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="skills"
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default relative border-t border-text-secondary/10 overflow-hidden"
    >
      <div className="px-6 md:px-12">
        <SectionHeader
          eyebrow={t('Keahlian & Tools', 'Skills & Tools')}
          title={t('Tech Stack Saya', 'My Tech Stack')}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        {GROUPS.map((group, groupIndex) => {
          const items = skills.filter((item) => item.category === group.category);
          return (
            <div
              key={group.category}
              className="flex flex-col md:flex-row gap-8 md:gap-16 items-start"
            >
              <motion.div
                initial={{ opacity: 0, filter: 'blur(8px)', y: 20 }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
                className="md:w-1/3"
              >
                <h4 className="text-2xl font-black text-text-primary tracking-tight mb-2">
                  {t(group.titleId, group.titleEn)}
                </h4>
                <p className="text-text-secondary font-medium text-sm leading-relaxed">
                  {t(group.descId, group.descEn)}
                </p>
              </motion.div>

              <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full">
                {items.map((tech, itemIndex) => (
                  <TechCard key={tech.id} tech={tech} itemIndex={itemIndex} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Batch 4: infinite tool marquee */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <TechMarquee />
      </div>
    </section>
  );
}

/**
 * Tilt + spotlight tech card (Batch 2 effect).
 */
function TechCard({ tech, itemIndex }: { tech: TechStackItem; itemIndex: number }) {
  const tilt = useCardTilt(6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: itemIndex * 0.04 }}
      className="h-full"
    >
      <div
        ref={tilt.ref}
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        className="tilt-card group relative flex flex-col items-center justify-center p-5 glass-shard rounded-2xl h-full overflow-hidden"
      >
        <div className="spotlight-glow" aria-hidden="true" />
        <div className="relative z-[2] flex flex-col items-center">
          <div className="w-11 h-11 mb-3 flex items-center justify-center pointer-events-none group-hover:scale-110 transition-transform duration-300">
            {renderSkillIcon(tech.iconName)}
          </div>
          <span className="text-xs sm:text-sm font-bold text-text-primary text-center leading-snug">
            {tech.name}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
