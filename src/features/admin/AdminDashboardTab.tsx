import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Award,
  Download,
  Eye,
  FolderKanban,
  Globe,
  Laptop,
  Mail,
  RefreshCw,
  Smartphone,
  Trash2,
  Users,
} from 'lucide-react';
import { certificatesData } from '@/data/certificatesData';
import { projectsData } from '@/data/projectsData';
import { clearAllSiteVisits, fetchDashboardSummary } from '@/services/adminContentService';
import type { DashboardSummary } from '@/types/admin.types';
import { formatRelativeTime } from '@/utils/formatRelativeTime';

interface AdminDashboardTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
  onUnreadCountChange?: (count: number) => void;
}

export function AdminDashboardTab({ onNotify, onUnreadCountChange }: AdminDashboardTabProps) {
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
      <div className="glass-panel rounded-2xl p-10 text-center text-sm text-text-secondary">
        Memuat ringkasan dashboard &amp; data pengunjung...
      </div>
    );
  }

  const maxDaily = Math.max(1, ...(summary?.dailySeries.map((d) => d.count) ?? [1]));
  const totalDevices = Math.max(1, (summary?.mobileVisits ?? 0) + (summary?.desktopVisits ?? 0));
  const desktopPct = Math.round(((summary?.desktopVisits ?? 0) / totalDevices) * 100);
  const mobilePct = 100 - desktopPct;

  const kpis = [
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
    },
    {
      label: 'Konten Portofolio',
      value:
        projectsData.length +
        (summary?.dynamicProjectsCount ?? 0) +
        certificatesData.length +
        (summary?.dynamicCertificatesCount ?? 0),
      sub: `${projectsData.length + (summary?.dynamicProjectsCount ?? 0)} proyek • ${
        certificatesData.length + (summary?.dynamicCertificatesCount ?? 0)
      } sertifikat`,
      icon: FolderKanban,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Ringkasan &amp; Statistik</h2>
          <p className="text-xs text-text-secondary">
            Pantau trafik pengunjung, sumber asal, dan aktivitas situs secara real-time.
          </p>
        </div>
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
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-text-secondary/20 hover:border-text-primary text-xs font-bold text-text-primary transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="glass-panel rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                  {kpi.label}
                </span>
                <span className="w-9 h-9 rounded-xl bg-text-primary/10 text-text-primary flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <p className="font-display text-3xl font-bold text-text-primary">{kpi.value}</p>
              <p className="text-xs text-text-secondary">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* 7-Day Chart + Device & Top Referrers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-text-primary" />
              <h3 className="text-base font-bold text-text-primary">Trafik 7 Hari Terakhir</h3>
            </div>
            <span className="font-mono text-xs text-text-secondary">
              {summary?.last7DaysVisits ?? 0} kunjungan
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-44 pt-4">
            {(summary?.dailySeries ?? []).map((point) => {
              const heightPct = Math.max(8, Math.round((point.count / maxDaily) * 100));
              return (
                <div key={point.dateLabel} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="font-mono text-[11px] font-bold text-text-primary">
                    {point.count}
                  </span>
                  <div className="w-full max-w-[42px] flex-1 flex items-end bg-text-secondary/10 rounded-xl overflow-hidden p-1">
                    <div
                      className="w-full rounded-lg bg-text-primary transition-all duration-500"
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

        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-text-primary" />
              <h3 className="text-base font-bold text-text-primary">Perangkat Pengunjung</h3>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-text-primary">
                    <Laptop className="w-4 h-4" />
                    Desktop / Laptop
                  </span>
                  <span className="font-mono text-text-secondary">
                    {summary?.desktopVisits ?? 0} ({desktopPct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-text-secondary/15 overflow-hidden">
                  <div className="h-full rounded-full bg-text-primary" style={{ width: `${desktopPct}%` }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-text-primary">
                    <Smartphone className="w-4 h-4" />
                    Mobile / HP
                  </span>
                  <span className="font-mono text-text-secondary">
                    {summary?.mobileVisits ?? 0} ({mobilePct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-text-secondary/15 overflow-hidden">
                  <div className="h-full rounded-full bg-text-primary/70" style={{ width: `${mobilePct}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-text-primary" />
              <h3 className="text-base font-bold text-text-primary">Sumber Pengunjung Terbanyak</h3>
            </div>
            {(summary?.topReferrers.length ?? 0) === 0 ? (
              <p className="text-xs text-text-secondary">Belum ada data sumber kunjungan.</p>
            ) : (
              <div className="space-y-2">
                {summary?.topReferrers.map((ref) => (
                  <div key={ref.source} className="flex items-center justify-between text-xs">
                    <span className="font-mono text-text-primary truncate">{ref.source}</span>
                    <span className="font-mono font-bold text-text-secondary">{ref.count}x</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Visitors Table */}
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-text-primary">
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
                    ? 'bg-text-primary text-background border-text-primary'
                    : 'border-text-secondary/20 text-text-secondary hover:text-text-primary'
                }`}
              >
                {opt.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-text-secondary/20 hover:border-text-primary text-xs font-bold text-text-primary transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          </div>
        </div>

        {filteredVisits.length === 0 ? (
          <p className="text-sm text-text-secondary py-6 text-center border border-dashed border-text-secondary/20 rounded-xl">
            Belum ada log kunjungan tercatat pada rentang ini.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-text-secondary/15 text-[11px] font-mono uppercase tracking-wider text-text-secondary">
                  <th className="py-2.5 pr-4">Waktu</th>
                  <th className="py-2.5 pr-4">Perangkat</th>
                  <th className="py-2.5 pr-4">Browser</th>
                  <th className="py-2.5 pr-4">Asal (Referrer)</th>
                  <th className="py-2.5">Layar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-text-secondary/10 text-xs">
                {filteredVisits.map((visit) => (
                  <tr key={visit.id} className="hover:bg-text-secondary/5">
                    <td className="py-2.5 pr-4 text-text-primary font-medium whitespace-nowrap">
                      {formatRelativeTime(visit.visited_at)}
                    </td>
                    <td className="py-2.5 pr-4 text-text-primary">{visit.device_type}</td>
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
