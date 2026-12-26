import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface JakartaClockState {
  timeLabel: string;
  isActiveHours: boolean;
}

function getJakartaClock(): JakartaClockState {
  const now = new Date();
  const timeLabel = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now);
  const hour = Number(timeLabel.split(':')[0] || 0);
  return {
    timeLabel,
    isActiveHours: hour >= 8 && hour < 22,
  };
}

/**
 * Live Bekasi / Jakarta (WIB, UTC+7) clock & response availability badge.
 */
export function LocalTimeBadge() {
  const { t } = useLanguage();
  const [clock, setClock] = useState<JakartaClockState>(() => getJakartaClock());

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(getJakartaClock());
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-md pointer-events-none flex items-center gap-2.5">
      <span className="w-8 h-8 rounded-lg bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0">
        <Clock className="w-4 h-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-bold font-mono text-[#0B1D39] dark:text-white leading-tight">
          {clock.timeLabel} WIB <span className="text-[10px] font-normal text-text-secondary">(UTC+7)</span>
        </p>
        <p className="text-[11px] text-text-secondary flex items-center gap-1.5 mt-0.5">
          <span
            aria-hidden="true"
            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
              clock.isActiveHours ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
            }`}
          />
          <span className="truncate">
            {clock.isActiveHours
              ? t('Jam Aktif • Respons Cepat', 'Active Hours • Fast Reply')
              : t('Di Luar Jam Kerja • Balas Pagi', 'Off Hours • Replies Morning')}
          </span>
        </p>
      </div>
    </div>
  );
}
