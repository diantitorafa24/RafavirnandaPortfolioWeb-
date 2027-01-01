import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { useLanguage, type AppLanguage } from '@/context/LanguageContext';

const CV_FILES: Record<AppLanguage, { url: string; fileName: string; labelId: string; labelEn: string }> = {
  id: {
    url: '/cv/cv-rafavirnanda-id.pdf',
    fileName: 'CV-Rafadiantito-Yuga-Virnanda-ID.pdf',
    labelId: 'Bahasa Indonesia',
    labelEn: 'Indonesian',
  },
  en: {
    url: '/cv/cv-rafavirnanda-en.pdf',
    fileName: 'CV-Rafadiantito-Yuga-Virnanda-EN.pdf',
    labelId: 'English',
    labelEn: 'English',
  },
};

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  adminCvUrl?: string | null;
}

/**
 * Interactive CV viewer modal that automatically opens the CV matching the active site language (ID/EN),
 * while allowing visitors to switch CV language, open in a new tab, or download the PDF.
 */
export function CvPreviewModal({ isOpen, onClose, adminCvUrl }: CvPreviewModalProps) {
  const { lang, t } = useLanguage();
  const [cvLang, setCvLang] = useState<AppLanguage>(lang);

  useEffect(() => {
    if (isOpen) {
      setCvLang(lang);
    }
  }, [isOpen, lang]);

  const activeCv = CV_FILES[cvLang];
  const resolvedUrl = cvLang === 'id' && adminCvUrl ? adminCvUrl : activeCv.url;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t('Curriculum Vitae — Rafadiantito Yuga Virnanda', 'Curriculum Vitae — Rafadiantito Yuga Virnanda')}
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-4">
        {/* Top Control Bar: Language Switcher + Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            {(['id', 'en'] as const).map((code) => {
              const active = cvLang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCvLang(code)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    active
                      ? 'bg-[#F97316] text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1D39] dark:hover:text-white'
                  }`}
                >
                  {code === 'id' ? 'CV Bahasa Indonesia' : 'CV English'}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={resolvedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0B1D39] dark:hover:border-white text-xs font-bold text-[#0B1D39] dark:text-white transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t('Buka Tab Baru', 'Open in New Tab')}</span>
            </a>

            <a
              href={resolvedUrl}
              download={activeCv.fileName}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1D39] dark:bg-white text-white dark:text-[#0B1D39] hover:opacity-90 text-xs font-bold shadow-sm transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t('Unduh PDF', 'Download PDF')}</span>
            </a>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 h-[65vh] min-h-[420px]">
          <iframe
            key={resolvedUrl}
            src={`${resolvedUrl}#view=FitH`}
            title={`CV Rafavirnanda (${cvLang.toUpperCase()})`}
            className="w-full h-full border-0"
          />
        </div>

        <p className="text-[11px] text-text-secondary flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
          <span>
            {t(
              'Jika pratinjau PDF tidak muncul di browser HP, gunakan tombol Buka Tab Baru atau Unduh PDF di atas.',
              'If the inline PDF preview does not render on mobile browsers, use Open in New Tab or Download PDF above.'
            )}
          </span>
        </p>
      </div>
    </Modal>
  );
}
