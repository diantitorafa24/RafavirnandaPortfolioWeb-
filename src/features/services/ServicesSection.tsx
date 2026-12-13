import { motion } from 'framer-motion';
import { Activity, Bot, Code2, Network } from 'lucide-react';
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
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default relative border-t border-text-secondary/10"
    >
      <div className="px-6 md:px-12">
        <SectionHeader eyebrow={t('Penawaran', 'What I Offer')} title={t('Layanan', 'Services')} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {SERVICES.map((service, idx) => (
          <motion.article
            key={service.id}
            initial={{ opacity: 0, filter: 'blur(10px)', y: 30 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            className="glass-panel hover-card-lift rounded-2xl p-6 md:p-8 flex items-start gap-5"
          >
            <div className="p-3.5 rounded-xl glass-shard shrink-0" style={{ color: 'var(--glow)' }}>
              {service.icon}
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-text-primary">
                {t(service.titleId, service.titleEn)}
              </h3>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                {t(service.descId, service.descEn)}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
