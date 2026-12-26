import { Clock } from 'lucide-react';
import { useJakartaClock } from '@/components/ui/LiveClockWidget';
import { useLanguage } from '@/context/LanguageContext';

/**
 * Live Bekasi / Jakarta (WIB, UTC+7) date, HH:MM:SS clock & response availability badge.
 */
export function LocalTimeBadge() {
  const { t } = useLanguage();
  const clock = useJakartaClock();

  return (
    <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-md pointer-events-none flex items-center gap-3">
      <span className="w-8 h-8 rounded-lg bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0">
        <Clock className="w-4 h-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium text-text-secondary truncate">
          {clock.dateLabel}
        </p>
        <p className="text-xs font-bold font-mono tabular-nums text-[#0B1D39] dark:text-white leading-tight mt-0.5">
          {clock.timeLabel} WIB{' '}
          <span className="text-[10px] font-normal text-text-secondary">(UTC+7)</span>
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
