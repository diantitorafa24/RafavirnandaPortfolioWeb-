import { motion } from 'framer-motion';
import { Activity, Bot, Code2, Network } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';

const SERVICES = [
  {
    id: 'srv-noc',
    title: 'ISP & Network Operations (NOC)',
    description:
      'Monitoring konektivitas jaringan MikroTik Winbox, analisis anomali trafik, troubleshooting koneksi pelanggan, serta manajemen ODP dan ONT.',
    icon: <Activity className="w-6 h-6" />,
  },
  {
    id: 'srv-infra',
    title: 'Infrastructure & Cabling',
    description:
      'Penarikan kabel UTP LAN, crimping RJ45, perakitan rack server, instalasi Access Point, serta dasar penyambungan Fiber Optic.',
    icon: <Network className="w-6 h-6" />,
  },
  {
    id: 'srv-web',
    title: 'Web Development',
    description:
      'Pengembangan website profil, dashboard monitoring, dan aplikasi web responsif berbasis React, TypeScript, PHP, Laravel, serta MySQL.',
    icon: <Code2 className="w-6 h-6" />,
  },
  {
    id: 'srv-automation',
    title: 'Workflow & Bot Automation',
    description:
      'Otomasi alur kerja digital menggunakan n8n dan Telegram Bot API yang terhubung dengan database, Google Sheets, dan Google Calendar.',
    icon: <Bot className="w-6 h-6" />,
  },
];

/**
 * Services section highlighting Rafavirnanda's core technical offerings.
 */
export function ServicesSection() {
  return (
    <section
      id="service"
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default relative border-t border-text-secondary/10"
    >
      <div className="px-6 md:px-12">
        <SectionHeader eyebrow="What I Offer" title="Services" />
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
              <h3 className="text-xl font-semibold text-text-primary">{service.title}</h3>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                {service.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
