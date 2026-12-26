import { motion } from 'framer-motion';
import { Award, Briefcase, Cpu, FolderKanban } from 'lucide-react';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { useLanguage } from '@/context/LanguageContext';

interface KeyMetricsStripProps {
  totalProjectsCount: number;
  skillsCount: number;
  certificatesCount: number;
  experiencesCount: number;
}

/**
 * Compact 4-column key metrics strip bridging Hero and About Me with live portfolio counts.
 */
export function KeyMetricsStrip({
  totalProjectsCount,
  skillsCount,
  certificatesCount,
  experiencesCount,
}: KeyMetricsStripProps) {
  const { t } = useLanguage();

  const metrics = [
    {
      id: 'metric-projects',
      href: '#projects',
      value: totalProjectsCount,
      suffix: '+',
      label: t('Karya & Proyek', 'Works & Projects'),
      detail: t('Web, automasi & proyek lapangan', 'Web, automation & field NOC'),
      icon: FolderKanban,
    },
    {
      id: 'metric-skills',
      href: '#skills',
      value: skillsCount,
      suffix: '+',
      label: t('Keahlian Teknis', 'Technical Skills'),
      detail: t('MikroTik, Laravel, React & n8n', 'MikroTik, Laravel, React & n8n'),
      icon: Cpu,
    },
    {
      id: 'metric-certs',
      href: '#certificates',
      value: certificatesCount,
      suffix: '',
      label: t('Sertifikat Resmi', 'Verified Credentials'),
      detail: t('Kompetensi MikroTik & Cisco', 'MikroTik & Cisco certified'),
      icon: Award,
    },
    {
      id: 'metric-exp',
      href: '#experience',
      value: experiencesCount,
      suffix: '',
      label: t('Pengalaman Kerja', 'Industry Experience'),
      detail: t('NOC Engineer @ PT DISA & CRM', 'NOC Engineer @ PT DISA & CRM'),
      icon: Briefcase,
    },
  ];

  return (
    <section
      aria-label={t('Ringkasan Pencapaian', 'Key Metrics')}
      className="w-full max-w-7xl mx-auto px-6 md:px-12 pb-12 md:pb-16 -mt-4 relative z-10"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {metrics.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.a
              key={item.id}
              href={item.href}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: 'easeOut' }}
              className="group bg-white dark:bg-slate-900 border border-slate-300/80 dark:border-slate-800 hover:border-[#F97316]/60 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1D39] dark:text-white tracking-tight">
                  <AnimatedCounter value={item.value} suffix={item.suffix} duration={1100} />
                </span>
              </div>

              <div>
                <p className="text-xs sm:text-sm font-bold text-[#0B1D39] dark:text-white group-hover:text-[#F97316] transition-colors">
                  {item.label}
                </p>
                <p className="text-[11px] sm:text-xs text-text-secondary mt-0.5 line-clamp-1">
                  {item.detail}
                </p>
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
