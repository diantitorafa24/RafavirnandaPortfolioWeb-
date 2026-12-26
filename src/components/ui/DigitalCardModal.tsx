import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, Mail, MapPin, Phone, QrCode } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Modal } from '@/components/ui/Modal';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profileData';

const PORTFOLIO_URL = 'https://rafavirnanda.my.id';

interface DigitalCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCopySuccess?: (message: string) => void;
}

/**
 * Digital business card modal with a locally generated scannable QR code
 * for quick sharing in person or on mobile.
 */
export function DigitalCardModal({ isOpen, onClose, onCopySuccess }: DigitalCardModalProps) {
  const { t } = useLanguage();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen || qrDataUrl) return;
    let active = true;
    QRCode.toDataURL(PORTFOLIO_URL, {
      width: 320,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0B1D39',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        // Ignore QR generation errors
      });
    return () => {
      active = false;
    };
  }, [isOpen, qrDataUrl]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_URL);
      setCopied(true);
      onCopySuccess?.(t('Link portofolio berhasil disalin!', 'Portfolio link copied!'));
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onCopySuccess?.(PORTFOLIO_URL);
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'rafavirnanda-qr-code.png';
    link.click();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t('Kartu Nama Digital', 'Digital Business Card')}
      maxWidthClass="max-w-md"
    >
      <div className="space-y-5">
        {/* Identity Card Preview */}
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-5 space-y-5">
          <div className="flex items-center gap-3.5">
            <BrandLogo className="w-11 h-11 shrink-0 shadow-sm" />
            <div className="min-w-0">
              <h4 className="text-base font-extrabold text-[#0B1D39] dark:text-white truncate">
                {profileData.fullName}
              </h4>
              <p className="text-xs font-semibold text-[#F97316]">
                NOC Engineer &amp; Web Developer
              </p>
              <p className="text-[11px] text-text-secondary flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-[#F97316] shrink-0" />
                <span>{t(profileData.personalDetails.domicile, 'Bekasi, West Java')}</span>
              </p>
            </div>
          </div>

          {/* Scannable QR Frame (always white background for reliable camera contrast) */}
          <div className="flex flex-col items-center justify-center py-2">
            <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="QR Code rafavirnanda.my.id"
                  className="w-44 h-44 sm:w-48 sm:h-48 block"
                />
              ) : (
                <div className="w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center text-slate-400">
                  <QrCode className="w-10 h-10 animate-pulse" />
                </div>
              )}
            </div>
            <p className="mt-2.5 font-mono text-[11px] font-semibold text-text-secondary">
              {t('Scan untuk buka ', 'Scan to open ')}
              <span className="text-[#0B1D39] dark:text-white">rafavirnanda.my.id</span>
            </p>
          </div>

          {/* Quick Contact Info */}
          <div className="pt-3.5 border-t border-slate-200 dark:border-slate-700 space-y-2 text-xs">
            <div className="flex items-center gap-2.5 text-text-secondary">
              <Mail className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
              <span className="font-mono text-[#0B1D39] dark:text-slate-200 truncate">
                {profileData.personalDetails.email}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-text-secondary">
              <Phone className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
              <span className="font-mono text-[#0B1D39] dark:text-slate-200">
                {profileData.personalDetails.whatsapp}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => void handleCopyUrl()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#0B1D39] dark:hover:border-white text-xs font-bold text-[#0B1D39] dark:text-white transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-500" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            <span>{copied ? t('Tersalin', 'Copied') : t('Salin Link', 'Copy Link')}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadQr}
            disabled={!qrDataUrl}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#ea580c] disabled:opacity-50 text-xs font-bold text-white shadow-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>{t('Unduh QR', 'Download QR')}</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
