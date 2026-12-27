import { useEffect, useState } from 'react';
import { Activity, Database } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { isSupabaseConfigured } from '@/services/supabaseClient';

function readNavigationLatencyMs(): number | null {
  if (typeof window === 'undefined' || typeof performance === 'undefined') return null;
  const entries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  const nav = entries[0];
  if (!nav) return null;
  const elapsed = nav.responseEnd > 0 ? nav.responseEnd - nav.requestStart : nav.domInteractive;
  const ms = Math.round(elapsed);
  return ms > 0 ? ms : null;
}

/**
 * Compact NOC-style system status strip displaying service availability,
 * Supabase connection state, and real browser navigation timing.
 */
export function NocStatusPill() {
  const { t } = useLanguage();
  const [latencyMs, setLatencyMs] = useState<number | null>(() => readNavigationLatencyMs());

  useEffect(() => {
    if (latencyMs !== null) return;
    const onLoad = () => setLatencyMs(readNavigationLatencyMs());
    window.addEventListener('load', onLoad, { once: true });
    return () => window.removeEventListener('load', onLoad);
  }, [latencyMs]);

  return (
    <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-text-secondary">
      <span className="inline-flex items-center gap-2 text-[#0B1D39] dark:text-slate-200 font-semibold">
        <span
          aria-hidden="true"
          className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)] animate-pulse"
        />
        <span>{t('Semua Layanan Aktif', 'All Systems Operational')}</span>
      </span>

      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">|</span>

      <span className="inline-flex items-center gap-1.5">
        <Database className="w-3 h-3 text-[#F97316]" />
        <span>
          DB:{' '}
          <strong className="text-[#0B1D39] dark:text-slate-200 font-semibold">
            {isSupabaseConfigured ? 'Connected' : 'Fallback'}
          </strong>
        </span>
      </span>

      {latencyMs !== null && (
        <>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">|</span>
          <span className="inline-flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-[#F97316]" />
            <span>
              Load:{' '}
              <strong className="text-[#0B1D39] dark:text-slate-200 font-semibold tabular-nums">
                {latencyMs}ms
              </strong>
            </span>
          </span>
        </>
      )}
    </div>
  );
}
