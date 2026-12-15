import { motion } from 'framer-motion';
import { Activity, ArrowRight, Bot, Code2, Network } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';

const SERVICES = [
  {
    id: 'srv-noc',
    titleId: 'Operasional Jaringan & ISP (NOC)',
    titleEn: 'ISP & Network Operations (NOC)',
    descId:
      'Monitoring konektivitas jaringan MikroTik Winbox, analisis anomali trafik, troubleshooting koneksi pelanggan, serta manajemen ODP dan ONT.',
    descEn:
      'MikroTik Winbox network monitoring, traffic anomaly analysis, customer connection troubleshooting, and ODP/ONT management.',
    icon: <Activity className="w-6 h-6" />,
  },
  {
    id: 'srv-infra',
    titleId: 'Infrastruktur & Pengkabelan',
    titleEn: 'Infrastructure & Cabling',
    descId:
      'Penarikan kabel UTP LAN, crimping RJ45, perakitan rack server, instalasi Access Point, serta dasar penyambungan Fiber Optic.',
    descEn:
      'UTP LAN cabling, RJ45 crimping, server rack assembly, Access Point installation, and basic Fiber Optic splicing.',
    icon: <Network className="w-6 h-6" />,
  },
  {
    id: 'srv-web',
    titleId: 'Pengembangan Web',
    titleEn: 'Web Development',
    descId:
      'Pengembangan website profil, dashboard monitoring, dan aplikasi web responsif berbasis React, TypeScript, PHP, Laravel, serta MySQL.',
    descEn:
      'Profile websites, monitoring dashboards, and responsive web applications built with React, TypeScript, PHP, Laravel, and MySQL.',
    icon: <Code2 className="w-6 h-6" />,
  },
  {
    id: 'srv-automation',
    titleId: 'Automasi Workflow & Bot',
    titleEn: 'Workflow & Bot Automation',
    descId:
      'Otomasi alur kerja digital menggunakan n8n dan Telegram Bot API yang terhubung dengan database, Google Sheets, dan Google Calendar.',
    descEn:
      'Digital workflow automation using n8n and Telegram Bot API integrated with databases, Google Sheets, and Google Calendar.',
    icon: <Bot className="w-6 h-6" />,
  },
];

/**
 * Services section highlighting Rafavirnanda's core technical offerings.
 */
export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="service"
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-16 md:py-24 cursor-default relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
          <SectionHeader
            eyebrow={t('Penawaran', 'What I Offer')}
            title={t('Layanan', 'Services')}
            className="mb-4 md:mb-6"
          />
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {t(
              'Kombinasi keahlian operasional jaringan ISP, infrastruktur fisik, pengembangan web, hingga automasi workflow siap pakai.',
              'Combining hands-on ISP network operations, physical infrastructure, modern web development, and ready-to-run workflow automation.'
            )}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-text-primary text-background text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity"
          >
            <span>{t('Diskusikan Kebutuhan', 'Discuss a Project')}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: 'easeOut' }}
              className="glass-panel hover-card-lift rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl glass-shard shrink-0" style={{ color: 'var(--glow)' }}>
                  {service.icon}
                </div>
                <span className="font-mono text-xs font-bold text-text-secondary/70">
                  0{idx + 1}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-semibold text-text-primary">
                  {t(service.titleId, service.titleEn)}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {t(service.descId, service.descEn)}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
