import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Coffee,
  Copy,
  Download,
  ExternalLink,
  Heart,
  Maximize2,
  QrCode,
  Sparkles,
} from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';

const SAWERIA_URL = 'https://saweria.co/Rafavirnanda';
const QRIS_IMAGE_URL = '/images/qris-rafavirnanda.jpg';

/**
 * Support Me section featuring Saweria link and scannable QRIS card with zoom & download.
 */
export function SupportSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const handleCopySaweria = async () => {
    try {
      await navigator.clipboard.writeText(SAWERIA_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="support"
      className="scroll-mt-24 w-full max-w-7xl mx-auto py-16 md:py-24 px-6 md:px-12 cursor-default"
    >
      <SectionHeader
        eyebrow={t('Dukungan', 'Support Me')}
        title={t('Dukung Karya Saya', 'Support My Work')}
        subtitle={t(
          'Jika proyek, automasi, atau catatan teknis saya bermanfaat, Anda bisa memberi dukungan lewat Saweria atau QRIS.',
          'If my projects, automation tools, or technical work helped you, feel free to support via Saweria or QRIS.'
        )}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: Saweria Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col justify-between gap-6"
        >
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 rounded-2xl bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0">
                  <Coffee className="w-6 h-6" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0B1D39] dark:text-white">
                    Saweria
                  </h3>
                  <p className="text-xs font-mono text-text-secondary">saweria.co/Rafavirnanda</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F97316]/10 border border-[#F97316]/25 text-[11px] font-bold text-[#F97316]">
                <Heart className="w-3 h-3 fill-[#F97316]" />
                <span>{t('Dukungan Cepat', 'Quick Support')}</span>
              </span>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed">
              {t(
                'Setiap dukungan membantu biaya domain, eksperimen lab jaringan MikroTik, pengembangan bot automasi, dan proyek open-source berikutnya.',
                'Every contribution helps cover domain costs, MikroTik network lab experiments, automation bots, and upcoming open-source projects.'
              )}
            </p>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2.5">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#F97316] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('Metode Pembayaran Saweria', 'Saweria Payment Methods')}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['QRIS', 'GoPay', 'OVO', 'DANA', 'LinkAja', 'ShopeePay'].map((method) => (
                  <span
                    key={method}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-[#0B1D39] dark:text-slate-200"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={SAWERIA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#ea580c] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
            >
              <Coffee className="w-4 h-4" />
              <span>{t('Traktir via Saweria', 'Support on Saweria')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => void handleCopySaweria()}
              className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#0B1D39] dark:hover:border-white text-xs font-bold text-[#0B1D39] dark:text-white transition-colors"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-500" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>{copied ? t('Tersalin', 'Copied') : t('Salin Link', 'Copy Link')}</span>
            </button>
          </div>
        </motion.div>

        {/* Right: QRIS Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.06, ease: 'easeOut' }}
          className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col sm:flex-row items-center gap-6"
        >
          {/* Scannable QRIS Preview */}
          <div className="w-full sm:w-52 shrink-0 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="group relative w-full max-w-[220px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white shadow-sm hover:border-[#F97316] transition-colors"
              aria-label={t('Perbesar gambar QRIS', 'Zoom QRIS image')}
            >
              <img
                src={QRIS_IMAGE_URL}
                alt="QRIS Rafavirnanda"
                loading="lazy"
                className="w-full h-auto object-contain block"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1D39]/85 text-white text-[10px] font-bold opacity-90 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3 h-3" />
                <span>{t('Perbesar', 'Zoom')}</span>
              </span>
            </button>
          </div>

          {/* QRIS Details & Actions */}
          <div className="flex-1 flex flex-col justify-between gap-4 w-full">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0">
                  <QrCode className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-[#0B1D39] dark:text-white">
                    QRIS Nasional
                  </h3>
                  <p className="text-[11px] font-mono text-text-secondary">
                    NMID: ID1026672436312
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {t(
                  'Scan langsung menggunakan aplikasi e-wallet atau mobile banking apa saja yang mendukung QRIS (BCA, Mandiri, BRI, BNI, GoPay, OVO, DANA, ShopeePay).',
                  'Scan directly with any Indonesian e-wallet or mobile banking app supporting QRIS.'
                )}
              </p>

              <div className="text-xs font-semibold text-[#0B1D39] dark:text-slate-200 bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-800 rounded-xl px-3.5 py-2.5">
                Merchant: <span className="text-[#F97316]">Rafavirnanda, Komputer</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1D39] dark:bg-white text-white dark:text-[#0B1D39] text-xs font-bold hover:opacity-90 transition-opacity"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{t('Perbesar QRIS', 'Zoom QRIS')}</span>
              </button>

              <a
                href={QRIS_IMAGE_URL}
                download="qris-rafavirnanda.jpg"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#F97316] text-xs font-bold text-[#0B1D39] dark:text-white hover:text-[#F97316] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t('Unduh', 'Download')}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* QRIS Lightbox Modal */}
      <Modal
        isOpen={zoomOpen}
        onClose={() => setZoomOpen(false)}
        title="QRIS — Rafavirnanda, Komputer"
        maxWidthClass="max-w-md"
      >
        <div className="space-y-4">
          <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white">
            <img
              src={QRIS_IMAGE_URL}
              alt="QRIS Rafavirnanda Full"
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-text-secondary">NMID: ID1026672436312</span>
            <a
              href={QRIS_IMAGE_URL}
              download="qris-rafavirnanda.jpg"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] hover:bg-[#ea580c] text-white text-xs font-bold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t('Simpan QRIS', 'Save QRIS')}</span>
            </a>
          </div>
        </div>
      </Modal>
    </section>
  );
}
