import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Hash, Maximize2, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Modal } from '@/components/ui/Modal';
import { useCardTilt } from '@/hooks/useCardTilt';
import { localizeCertificate } from '@/data/enTranslations';
import { certificatesData, type CertificateItem } from '@/data/certificatesData';

interface CertificatesSectionProps {
  certificates?: CertificateItem[];
}

/**
 * Tilt + spotlight certificate card (Batch 2 effect).
 */
function CertificateCard({
  cert,
  idx,
  hasError,
  onSelect,
  onImageError,
}: {
  cert: CertificateItem;
  idx: number;
  hasError: boolean;
  onSelect: (cert: CertificateItem) => void;
  onImageError: (id: string) => void;
}) {
  const { t } = useLanguage();
  const tilt = useCardTilt(5);

  return (
    <motion.article
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: idx * 0.06, ease: 'easeOut' }}
      className="h-full"
    >
      <div
        ref={tilt.ref}
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        onClick={() => onSelect(cert)}
        className="tilt-card cursor-pointer group relative glass-panel rounded-2xl overflow-hidden flex flex-col justify-between h-full"
      >
        <div className="spotlight-glow" aria-hidden="true" />
        <div className="relative z-[2] flex flex-col justify-between flex-1">
          <div className="relative aspect-[16/11] bg-thirdary border-b border-text-secondary/10 overflow-hidden">
            {!hasError ? (
              <img
                src={cert.imageUrl}
                alt={`Sertifikat ${cert.title}`}
                loading="lazy"
                onError={() => onImageError(cert.id)}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-text-secondary">
                <Award className="w-8 h-8" />
                <span className="font-mono text-xs">{cert.certificateNumber}</span>
              </div>
            )}

            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-background/90 backdrop-blur-sm border border-text-secondary/15 font-mono text-[11px] font-semibold text-text-primary">
              {cert.issueDate}
            </span>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-text-primary leading-snug">
                {cert.title}
              </h3>
              <p className="text-sm font-medium text-text-secondary">{cert.issuer}</p>
              <p className="text-sm text-text-secondary leading-relaxed">{cert.description}</p>
            </div>

            <div className="pt-4 border-t border-text-secondary/10 flex items-center justify-between gap-2 text-xs">
              <span className="font-mono text-text-secondary flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5" />
                <span>{cert.certificateNumber}</span>
              </span>
              <span className="font-bold text-text-primary inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>{t('Lihat Sertifikat', 'View Certificate')}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Certificates section showcasing verified training & competency credentials with image preview and lightbox.
 */
export function CertificatesSection({
  certificates = certificatesData,
}: CertificatesSectionProps) {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const localizedCertificates = certificates.map((cert) => localizeCertificate(cert, lang));

  return (
    <section
      id="certificates"
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-16 md:py-24 cursor-default relative"
    >
      <div className="px-6 md:px-12">
        <SectionHeader
          eyebrow={t('Kredensial', 'Credentials')}
          title={t('Sertifikat', 'Certificates')}
          subtitle={t(
            'Sertifikasi kompetensi resmi yang memvalidasi keahlian jaringan dan teknologi.',
            'Verified competency certifications validating my networking and technical skills.'
          )}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {localizedCertificates.map((cert, idx) => (
          <CertificateCard
            key={cert.id}
            cert={cert}
            idx={idx}
            hasError={Boolean(failedImages[cert.id])}
            onSelect={setSelected}
            onImageError={(id) => setFailedImages((prev) => ({ ...prev, [id]: true }))}
          />
        ))}
      </div>

      <Modal
        isOpen={selected !== null}
        onClose={() => {
          setZoomed(false);
          setSelected(null);
        }}
        title={selected?.title ?? ''}
        maxWidthClass="max-w-3xl"
      >
        {selected && (
          <div className="space-y-5">
            <div className="relative group rounded-xl overflow-hidden border border-text-secondary/15 bg-thirdary">
              <img
                src={selected.imageUrl}
                alt={`Sertifikat ${selected.title}`}
                onClick={() => setZoomed(true)}
                className="w-full h-auto object-contain cursor-zoom-in"
              />
              <button
                type="button"
                onClick={() => setZoomed(true)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/75 text-white text-xs font-semibold hover:bg-black/90 transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{t('Perbesar', 'Zoom')}</span>
              </button>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed">{selected.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 rounded-xl bg-thirdary/50 border border-text-secondary/10 flex items-center gap-3">
                <Hash className="w-4 h-4 text-text-secondary shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-secondary">
                    {t('Nomor Sertifikat', 'Certificate Number')}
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
                    {t('Tanggal Terbit', 'Issue Date')}
                  </p>
                  <p className="font-semibold text-text-primary">{selected.issueDate}</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              {selected.verifyUrl && (
                <a
                  href={selected.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f172a] text-white dark:bg-[#ececec] dark:text-[#0a0a0a] text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  <span>{t('Verifikasi Kredensial', 'Verify Credential')}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>

      {zoomed && selected && (
        <div
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-[95] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label={t('Tutup perbesaran', 'Close zoom')}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={selected.imageUrl}
            alt={`Sertifikat ${selected.title}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
