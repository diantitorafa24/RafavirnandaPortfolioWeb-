import { useEffect, useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ClockParts {
  dateLabel: string;
  timeLabel: string;
  isActiveHours: boolean;
}

function getJakartaClockParts(lang: 'id' | 'en'): ClockParts {
  const now = new Date();
  const locale = lang === 'en' ? 'en-GB' : 'id-ID';

  const dateLabel = new Intl.DateTimeFormat(locale, {
    timeZone: 'Asia/Jakarta',
    weekday: 'long',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(now);

  const timeLabel = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const hour = Number(timeLabel.split(':')[0] || 0);
  return {
    dateLabel,
    timeLabel,
    isActiveHours: hour >= 8 && hour < 22,
  };
}

/**
 * Custom hook returning real-time Asia/Jakarta (WIB) date and HH:MM:SS clock every second.
 */
export function useJakartaClock(): ClockParts {
  const { lang } = useLanguage();
  const [clock, setClock] = useState<ClockParts>(() => getJakartaClockParts(lang));

  useEffect(() => {
    setClock(getJakartaClockParts(lang));
    const id = window.setInterval(() => {
      setClock(getJakartaClockParts(lang));
    }, 1000);
    return () => window.clearInterval(id);
  }, [lang]);

  return clock;
}

/**
 * Sleek top telemetry bar inside Navbar showing live Day, Date, Year, and HH:MM:SS WIB.
 */
export function LiveClockBar() {
  const { t } = useLanguage();
  const clock = useJakartaClock();

  return (
    <div className="border-b border-slate-200/70 dark:border-slate-800/80 bg-slate-50/90 dark:bg-[#070b14]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-1.5 flex items-center justify-center sm:justify-between gap-3 text-[11px] font-mono">
        <div className="hidden sm:flex items-center gap-2 min-w-0 text-slate-600 dark:text-slate-300">
          <span
            aria-hidden="true"
            className={`w-2 h-2 rounded-full shrink-0 ${
              clock.isActiveHours
                ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)] animate-pulse'
                : 'bg-amber-500'
            }`}
          />
          <span className="truncate font-medium">
            {clock.isActiveHours
              ? t('Bekasi, ID • Jam Aktif', 'Bekasi, ID • Active Hours')
              : t('Bekasi, ID • Di Luar Jam Kerja', 'Bekasi, ID • Off Hours')}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
          <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-300">
            <Calendar className="w-3 h-3 text-[#F97316] shrink-0" />
            <span>{clock.dateLabel}</span>
          </span>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#0B1D39] dark:text-white font-bold tabular-nums shadow-sm">
            <Clock className="w-3 h-3 text-[#F97316]" />
            <span>{clock.timeLabel}</span>
            <span className="text-[10px] font-semibold text-[#F97316]">WIB</span>
          </span>
        </div>
      </div>
    </div>
  );
}
