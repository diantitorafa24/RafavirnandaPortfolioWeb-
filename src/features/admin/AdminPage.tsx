import { useCallback, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Clock,
  FolderKanban,
  Image,
  Inbox,
  LayoutDashboard,
  LogOut,
  Moon,
  Sun,
} from 'lucide-react';
import { ThemeBackground } from '@/components/layout/ThemeBackground';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useJakartaClock } from '@/components/ui/LiveClockWidget';
import { ToastNotification, type ToastState } from '@/components/ui/ToastNotification';
import { getAdminSession, signOutAdmin, subscribeAdminAuth } from '@/services/adminService';
import { isSupabaseConfigured } from '@/services/supabaseClient';
import { AdminCertificatesTab } from './AdminCertificatesTab';
import { AdminDashboardTab } from './AdminDashboardTab';
import { AdminExperienceSkillsTab } from './AdminExperienceSkillsTab';
import { AdminInboxTab } from './AdminInboxTab';
import { AdminLoginCard } from './AdminLoginCard';
import { AdminMediaTab } from './AdminMediaTab';
import { AdminProjectsTab } from './AdminProjectsTab';

export type AdminTab =
  | 'dashboard'
  | 'media'
  | 'projects'
  | 'certificates'
  | 'experience'
  | 'inbox';

interface AdminPageProps {
  onNavigateHome: () => void;
}

const TAB_GROUPS: Array<{
  heading: string;
  items: Array<{
    id: AdminTab;
    label: string;
    subtitle: string;
    icon: typeof LayoutDashboard;
  }>;
}> = [
  {
    heading: 'Overview',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        subtitle: 'Statistik kunjungan, grafik harian, & aksi cepat.',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    heading: 'Konten Portofolio',
    items: [
      {
        id: 'media',
        label: 'Foto, Bio & CV',
        subtitle: 'Kelola foto profil, biodata Hero/About, CV PDF, & galeri.',
        icon: Image,
      },
      {
        id: 'projects',
        label: 'Karya & Proyek',
        subtitle: 'Tambah atau edit karya web/automasi & proyek lapangan NOC.',
        icon: FolderKanban,
      },
      {
        id: 'certificates',
        label: 'Sertifikat',
        subtitle: 'Kelola kredensial pelatihan dan sertifikasi kompetensi.',
        icon: Award,
      },
      {
        id: 'experience',
        label: 'Pengalaman & Skill',
        subtitle: 'Perbarui riwayat pengalaman kerja dan daftar tech stack.',
        icon: Briefcase,
      },
    ],
  },
  {
    heading: 'Komunikasi',
    items: [
      {
        id: 'inbox',
        label: 'Inbox & Komentar',
        subtitle: 'Baca pesan masuk dari formulir kontak & moderasi komentar.',
        icon: Inbox,
      },
    ],
  },
];

const ALL_TABS = TAB_GROUPS.flatMap((g) => g.items);

export function AdminPage({ onNavigateHome }: AdminPageProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [unreadCount, setUnreadCount] = useState(0);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const clock = useJakartaClock();

  const notify = useCallback((type: 'success' | 'error', message: string) => {
    setToast({ type, message });
  }, []);

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  useEffect(() => {
    void getAdminSession().then((sess) => {
      setSession(sess);
      setCheckingAuth(false);
    });

    return subscribeAdminAuth(setSession);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    setIsDark(nextDark);
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setSession(null);
    notify('success', 'Berhasil logout dari Admin Panel.');
  };

  const currentTabMeta = ALL_TABS.find((t) => t.id === activeTab) ?? ALL_TABS[0];

  return (
    <div className="relative min-h-screen text-text-primary">
      <ThemeBackground />
      <div className="relative z-10">
        {checkingAuth ? (
          <div className="min-h-screen flex items-center justify-center text-sm text-text-secondary">
            Memeriksa otorisasi pemilik...
          </div>
        ) : !session ? (
          <AdminLoginCard
            onSuccess={() => void getAdminSession().then(setSession)}
            onBackHome={onNavigateHome}
          />
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Sidebar */}
              <aside className="lg:col-span-3 lg:sticky lg:top-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-2xl p-5 space-y-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BrandLogo className="w-9 h-9 shrink-0 shadow-sm" />
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-[#0B1D39] dark:text-white truncate">
                        Rafa Admin CMS
                      </p>
                      <p className="text-[11px] font-mono text-text-secondary truncate">
                        {session.user.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle tema"
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#F97316] text-text-primary shrink-0 transition-colors"
                  >
                    {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </button>
                </div>

                {/* Grouped Navigation */}
                <nav className="flex lg:flex-col gap-4 overflow-x-auto pb-1 lg:pb-0">
                  {TAB_GROUPS.map((group) => (
                    <div key={group.heading} className="flex lg:flex-col gap-1 shrink-0">
                      <p className="hidden lg:block px-2.5 pb-1 text-[10px] font-mono font-bold uppercase tracking-widest text-text-secondary">
                        {group.heading}
                      </p>
                      {group.items.map((tab) => {
                        const Icon = tab.icon;
                        const active = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`inline-flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                              active
                                ? 'bg-[#F97316] text-white shadow-sm'
                                : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1D39] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span className="inline-flex items-center gap-2.5">
                              <Icon className="w-4 h-4 shrink-0" />
                              {tab.label}
                            </span>
                            {tab.id === 'inbox' && unreadCount > 0 && (
                              <span
                                className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                                  active
                                    ? 'bg-white text-[#F97316]'
                                    : 'bg-[#F97316] text-white'
                                }`}
                              >
                                {unreadCount}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </nav>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex lg:flex-col gap-2">
                  <button
                    type="button"
                    onClick={onNavigateHome}
                    className="flex-1 inline-flex items-center justify-center lg:justify-start gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0B1D39] dark:hover:border-white text-xs font-bold text-[#0B1D39] dark:text-white transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Lihat Portofolio
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="flex-1 inline-flex items-center justify-center lg:justify-start gap-2 px-3.5 py-2.5 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20 text-xs font-bold transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </aside>

              {/* Main Content Area */}
              <main className="lg:col-span-9 min-w-0 space-y-6">
                {/* Context Header Bar */}
                <header className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-5 py-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="text-lg sm:text-xl font-extrabold text-[#0B1D39] dark:text-white tracking-tight">
                      {currentTabMeta.label}
                    </h1>
                    <p className="text-xs text-text-secondary mt-0.5">{currentTabMeta.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[11px] text-[#0B1D39] dark:text-slate-200">
                      <Clock className="w-3.5 h-3.5 text-[#F97316]" />
                      <span className="tabular-nums font-semibold">{clock.timeLabel} WIB</span>
                    </span>

                    <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {isSupabaseConfigured ? 'Supabase Live' : 'Offline Mode'}
                    </span>
                  </div>
                </header>

                {activeTab === 'dashboard' && (
                  <AdminDashboardTab
                    onNotify={notify}
                    onUnreadCountChange={setUnreadCount}
                    onNavigateTab={setActiveTab}
                  />
                )}
                {activeTab === 'media' && <AdminMediaTab onNotify={notify} />}
                {activeTab === 'projects' && <AdminProjectsTab onNotify={notify} />}
                {activeTab === 'certificates' && <AdminCertificatesTab onNotify={notify} />}
                {activeTab === 'experience' && <AdminExperienceSkillsTab onNotify={notify} />}
                {activeTab === 'inbox' && (
                  <AdminInboxTab onNotify={notify} onUnreadCountChange={setUnreadCount} />
                )}
              </main>
            </div>
          </div>
        )}
      </div>

      <ToastNotification toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default AdminPage;
