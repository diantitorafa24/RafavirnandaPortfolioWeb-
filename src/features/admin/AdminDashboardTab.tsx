import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Award,
  Briefcase,
  Compass,
  Download,
  Eye,
  FolderKanban,
  Globe,
  Image,
  Inbox,
  Laptop,
  Mail,
  RefreshCw,
  Smartphone,
  Trash2,
  Users,
} from 'lucide-react';
import { certificatesData } from '@/data/certificatesData';
import { fieldProjectsData } from '@/data/fieldProjectsData';
import { projectsData } from '@/data/projectsData';
import { clearAllSiteVisits, fetchDashboardSummary } from '@/services/adminContentService';
import type { DashboardSummary } from '@/types/admin.types';
import { formatRelativeTime } from '@/utils/formatRelativeTime';
import type { AdminTab } from './AdminPage';

interface AdminDashboardTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
  onUnreadCountChange?: (count: number) => void;
  onNavigateTab?: (tab: AdminTab) => void;
}

export function AdminDashboardTab({
  onNotify,
  onUnreadCountChange,
  onNavigateTab,
}: AdminDashboardTabProps) {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [clearing, setClearing] = useState(false);
  const [visitRange, setVisitRange] = useState<'all' | '7d' | 'today'>('all');

  const filteredVisits = useMemo(() => {
    const list = summary?.recentVisits ?? [];
    if (visitRange === 'all') return list;
    const now = new Date();
    const todayKey = now.toISOString().slice(0, 10);
    if (visitRange === 'today') {
      return list.filter((v) => (v.visited_at ?? '').slice(0, 10) === todayKey);
    }
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(now.getDate() - 7);
    return list.filter((v) => new Date(v.visited_at) >= sevenDaysAgo);
  }, [summary, visitRange]);

  const topBrowsers = useMemo(() => {
    const counts = new Map<string, number>();
    for (const v of summary?.recentVisits ?? []) {
      const name = v.browser || 'Other';
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);
  }, [summary]);

  const handleExportCsv = () => {
    if (filteredVisits.length === 0) {
      onNotify('error', 'Tidak ada data kunjungan untuk diexport.');
      return;
    }
    const headers = ['Waktu', 'Perangkat', 'Browser', 'Asal (Referrer)', 'Layar', 'Halaman'];
    const escape = (val: string) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = filteredVisits.map((v) =>
      [v.visited_at, v.device_type, v.browser, v.referrer, v.screen_size, v.page_path]
        .map(escape)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rafavirnanda-visits-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify('success', `Berhasil export ${filteredVisits.length} log kunjungan ke CSV.`);
  };

  const loadSummary = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchDashboardSummary();
      setSummary(data);
      onUnreadCountChange?.(data.unreadMessagesCount);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal memuat analitik.');
    } finally {
      setLoading(false);
    }
  }, [onNotify, onUnreadCountChange]);

  useEffect(() => {
    void loadSummary();
  }, [loadSummary]);

  const handleClearVisits = async () => {
    if (!window.confirm('Hapus semua log kunjungan? Tindakan ini tidak bisa dibatalkan.')) return;
    setClearing(true);
    try {
      await clearAllSiteVisits();
      onNotify('success', 'Semua log kunjungan berhasil dibersihkan.');
      await loadSummary();
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Gagal membersihkan log.');
    } finally {
      setClearing(false);
    }
  };

  if (loading && !summary) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center text-sm text-text-secondary">
        Memuat ringkasan dashboard &amp; data pengunjung...
      </div>
    );
  }

  const maxDaily = Math.max(1, ...(summary?.dailySeries.map((d) => d.count) ?? [1]));
  const totalDevices = Math.max(1, (summary?.mobileVisits ?? 0) + (summary?.desktopVisits ?? 0));
  const desktopPct = Math.round(((summary?.desktopVisits ?? 0) / totalDevices) * 100);
  const mobilePct = 100 - desktopPct;
  const totalWorksCount =
    projectsData.length + fieldProjectsData.length + (summary?.dynamicProjectsCount ?? 0);
  const totalCertsCount = certificatesData.length + (summary?.dynamicCertificatesCount ?? 0);

  const kpis: Array<{
    label: string;
    value: number;
    sub: string;
    icon: typeof Users;
    targetTab?: AdminTab;
  }> = [
    {
      label: 'Total Pengunjung',
      value: summary?.totalVisits ?? 0,
      sub: `${summary?.last7DaysVisits ?? 0} dalam 7 hari terakhir`,
      icon: Users,
    },
    {
      label: 'Pengunjung Hari Ini',
      value: summary?.todayVisits ?? 0,
      sub: 'Sesi unik hari ini',
      icon: Eye,
    },
    {
      label: 'Pesan & Komentar',
      value: (summary?.messagesCount ?? 0) + (summary?.commentsCount ?? 0),
      sub: `${summary?.unreadMessagesCount ?? 0} belum dibaca • ${summary?.commentsCount ?? 0} komentar`,
      icon: Mail,
      targetTab: 'inbox',
    },
    {
      label: 'Konten Portofolio',
      value: totalWorksCount + totalCertsCount,
      sub: `${totalWorksCount} karya/proyek • ${totalCertsCount} sertifikat`,
      icon: FolderKanban,
      targetTab: 'projects',
    },
  ];

  const quickActions: Array<{
    label: string;
    desc: string;
    tab: AdminTab;
    icon: typeof Image;
  }> = [
    { label: 'Foto, Bio & CV', desc: 'Perbarui profil & CV PDF', tab: 'media', icon: Image },
    { label: 'Karya & Proyek', desc: 'Tambah atau edit portofolio', tab: 'projects', icon: FolderKanban },
    { label: 'Pengalaman & Skill', desc: 'Kelola karier & tech stack', tab: 'experience', icon: Briefcase },
    {
      label: 'Inbox & Komentar',
      desc: `${summary?.unreadMessagesCount ?? 0} pesan belum dibaca`,
      tab: 'inbox',
      icon: Inbox,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-text-secondary">
          Pantau trafik pengunjung, sumber asal, perangkat, dan aktivitas situs secara real-time.
        </p>
        <div className="flex items-center gap-2">
          {(summary?.totalVisits ?? 0) > 0 && (
            <button
              type="button"
              onClick={() => void handleClearVisits()}
              disabled={clearing}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-red-500/25 text-red-500 hover:bg-red-500/10 text-xs font-bold transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {clearing ? 'Membersihkan...' : 'Reset Log'}
            </button>
          )}
          <button
            type="button"
            onClick={() => void loadSummary()}
            disabled={loading}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#F97316] text-xs font-bold text-[#0B1D39] dark:text-white transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#F97316] ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          const clickable = Boolean(kpi.targetTab && onNavigateTab);
          return (
            <div
              key={kpi.label}
              onClick={() => kpi.targetTab && onNavigateTab?.(kpi.targetTab)}
              className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3 transition-all ${
                clickable ? 'cursor-pointer hover:border-[#F97316]/60 hover:shadow-md' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">
                  {kpi.label}
                </span>
                <span className="w-9 h-9 rounded-xl bg-[#F97316]/10 text-[#F97316] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display text-3xl font-extrabold text-[#0B1D39] dark:text-white">
                  {kpi.value}
                </p>
                {clickable && <ArrowUpRight className="w-4 h-4 text-[#F97316]" />}
              </div>
              <p className="text-xs text-text-secondary">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      {onNavigateTab && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.tab}
                type="button"
                onClick={() => onNavigateTab(act.tab)}
                className="group text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#F97316]/50 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex items-center gap-3"
              >
                <span className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#0B1D39] dark:text-white group-hover:bg-[#F97316] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#0B1D39] dark:text-white truncate">
                    {act.label}
                  </p>
                  <p className="text-[11px] text-text-secondary truncate mt-0.5">{act.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* 7-Day Chart + Device, Browser & Top Referrers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#F97316]" />
              <h3 className="text-base font-bold text-[#0B1D39] dark:text-white">
                Trafik 7 Hari Terakhir
              </h3>
            </div>
            <span className="font-mono text-xs text-text-secondary">
              {summary?.last7DaysVisits ?? 0} kunjungan
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 pt-4">
            {(summary?.dailySeries ?? []).map((point, idx, arr) => {
              const heightPct = Math.max(8, Math.round((point.count / maxDaily) * 100));
              const isLatest = idx === arr.length - 1;
              return (
                <div
                  key={point.dateLabel}
                  className="flex flex-col items-center gap-2 h-full justify-end"
                >
                  <span className="font-mono text-[11px] font-bold text-[#0B1D39] dark:text-white">
                    {point.count}
                  </span>
                  <div className="w-full max-w-[42px] flex-1 flex items-end bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden p-1">
                    <div
                      className={`w-full rounded-lg transition-all duration-500 ${
                        isLatest
                          ? 'bg-[#F97316]'
                          : 'bg-[#0B1D39] dark:bg-slate-400'
                      }`}
                      style={{ height: `${heightPct}%` }}
                      title={`${point.dateLabel}: ${point.count} pengunjung`}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-text-secondary text-center">
                    {point.dateLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          {/* Devices */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#F97316]" />
              <h3 className="text-sm font-bold text-[#0B1D39] dark:text-white">
                Perangkat Pengunjung
              </h3>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[#0B1D39] dark:text-white">
                    <Laptop className="w-4 h-4 text-[#F97316]" />
                    Desktop / Laptop
                  </span>
                  <span className="font-mono text-text-secondary">
                    {summary?.desktopVisits ?? 0} ({desktopPct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0B1D39] dark:bg-white"
                    style={{ width: `${desktopPct}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[#0B1D39] dark:text-white">
                    <Smartphone className="w-4 h-4 text-[#F97316]" />
                    Mobile / HP
                  </span>
                  <span className="font-mono text-text-secondary">
                    {summary?.mobileVisits ?? 0} ({mobilePct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#F97316]"
                    style={{ width: `${mobilePct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Referrers & Browsers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#F97316]" />
                <h3 className="text-sm font-bold text-[#0B1D39] dark:text-white">
                  Sumber Pengunjung
                </h3>
              </div>
              {(summary?.topReferrers.length ?? 0) === 0 ? (
                <p className="text-xs text-text-secondary">Belum ada data sumber kunjungan.</p>
              ) : (
                <div className="space-y-2">
                  {summary?.topReferrers.map((ref) => (
                    <div key={ref.source} className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[#0B1D39] dark:text-slate-200 truncate">
                        {ref.source}
                      </span>
                      <span className="font-mono font-bold text-[#F97316]">{ref.count}x</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {topBrowsers.length > 0 && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#F97316]" />
                  <h3 className="text-sm font-bold text-[#0B1D39] dark:text-white">
                    Browser Teratas
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {topBrowsers.map((b) => (
                    <span
                      key={b.name}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[11px] text-[#0B1D39] dark:text-slate-200"
                    >
                      <span>{b.name}</span>
                      <span className="text-[#F97316] font-bold">{b.count}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Visitors Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-[#0B1D39] dark:text-white">
            Log Pengunjung Terbaru ({filteredVisits.length})
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: '7d', label: '7 Hari' },
                { id: 'today', label: 'Hari Ini' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setVisitRange(opt.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                  visitRange === opt.id
                    ? 'bg-[#0B1D39] dark:bg-white text-white dark:text-[#0B1D39] border-transparent'
                    : 'border-slate-200 dark:border-slate-700 text-text-secondary hover:text-[#0B1D39] dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F97316]/10 border border-[#F97316]/30 hover:bg-[#F97316] hover:text-white text-xs font-bold text-[#F97316] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          </div>
        </div>

        {filteredVisits.length === 0 ? (
          <p className="text-sm text-text-secondary py-6 text-center border border-dashed border-slate-200 dark:border-slate-700 rounded-xl">
            Belum ada log kunjungan tercatat pada rentang ini.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase tracking-wider text-text-secondary">
                  <th className="py-2.5 pr-4">Waktu</th>
                  <th className="py-2.5 pr-4">Perangkat</th>
                  <th className="py-2.5 pr-4">Browser</th>
                  <th className="py-2.5 pr-4">Asal (Referrer)</th>
                  <th className="py-2.5">Layar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {filteredVisits.map((visit) => (
                  <tr key={visit.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-2.5 pr-4 text-[#0B1D39] dark:text-white font-medium whitespace-nowrap">
                      {formatRelativeTime(visit.visited_at)}
                    </td>
                    <td className="py-2.5 pr-4 text-[#0B1D39] dark:text-slate-200">
                      {visit.device_type}
                    </td>
                    <td className="py-2.5 pr-4 text-text-secondary">{visit.browser}</td>
                    <td className="py-2.5 pr-4 font-mono text-text-secondary">{visit.referrer}</td>
                    <td className="py-2.5 font-mono text-text-secondary">{visit.screen_size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
