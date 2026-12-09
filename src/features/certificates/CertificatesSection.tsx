import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Hash } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Modal } from '@/components/ui/Modal';
import { certificatesData, type CertificateItem } from '@/data/certificatesData';

/**
 * Certificates section showcasing verified training & competency credentials.
 */
export function CertificatesSection() {
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  return (
    <section
      id="certificates"
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default relative border-t border-text-secondary/10"
    >
      <div className="px-6 md:px-12">
        <SectionHeader eyebrow="Credentials" title="Certificates" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificatesData.map((cert, idx) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, filter: 'blur(10px)', y: 30 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            onClick={() => setSelected(cert)}
            className="cursor-pointer group glass-panel hover-card-lift rounded-2xl p-6 md:p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="p-3 rounded-xl glass-shard text-text-primary shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-lg bg-background/80 border border-text-secondary/15 text-text-secondary">
                  {cert.issueDate}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xl font-semibold text-text-primary leading-snug">
                  {cert.title}
                </h3>
                <p className="text-sm font-medium text-text-secondary">{cert.issuer}</p>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed">{cert.description}</p>
            </div>

            <div className="pt-4 border-t border-text-secondary/10 flex items-center justify-between gap-2 text-xs">
              <span className="font-mono text-text-secondary flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5" />
                <span>{cert.certificateNumber}</span>
              </span>
              <span className="font-bold text-text-primary inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>Detail</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      <Modal
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
      >
        {selected && (
          <div className="space-y-5">
            <div className="p-5 rounded-2xl glass-shard space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                Sertifikat Kelulusan
              </p>
              <h4 className="text-2xl font-semibold text-text-primary">{selected.title}</h4>
              <p className="text-sm text-text-secondary">{selected.issuer}</p>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed">{selected.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 rounded-xl bg-thirdary/50 border border-text-secondary/10 flex items-center gap-3">
                <Hash className="w-4 h-4 text-text-secondary shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-secondary">
                    Nomor Sertifikat
                  </p>
                  <p className="font-mono font-semibold text-text-primary">
                    {selected.certificateNumber}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-thirdary/50 border border-text-secondary/10 flex items-center gap-3">
                <Calendar className="w-4 h-4 text-text-secondary shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-secondary">
                    Tanggal Terbit
                  </p>
                  <p className="font-semibold text-text-primary">{selected.issueDate}</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={selected.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f172a] text-white dark:bg-[#ececec] dark:text-[#0a0a0a] text-sm font-bold hover:opacity-90 transition-opacity"
              >
                <span>Verifikasi di learn.idn.id</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
