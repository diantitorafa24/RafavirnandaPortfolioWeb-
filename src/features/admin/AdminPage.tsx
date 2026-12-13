import { useCallback, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  ArrowLeft,
  Award,
  Briefcase,
  FolderKanban,
  Image,
  Inbox,
  LayoutDashboard,
  LogOut,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { ThemeBackground } from '@/components/layout/ThemeBackground';
import { ToastNotification, type ToastState } from '@/components/ui/ToastNotification';
import { getAdminSession, isOwnerSession, signOutAdmin } from '@/services/adminService';
import { supabase } from '@/services/supabaseClient';
import { AdminCertificatesTab } from './AdminCertificatesTab';
import { AdminDashboardTab } from './AdminDashboardTab';
import { AdminExperienceSkillsTab } from './AdminExperienceSkillsTab';
import { AdminInboxTab } from './AdminInboxTab';
import { AdminLoginCard } from './AdminLoginCard';
import { AdminMediaTab } from './AdminMediaTab';
import { AdminProjectsTab } from './AdminProjectsTab';

type AdminTab = 'dashboard' | 'media' | 'projects' | 'certificates' | 'experience' | 'inbox';

interface AdminPageProps {
  onNavigateHome: () => void;
}

const TABS: Array<{ id: AdminTab; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'media', label: 'Foto & Profil', icon: Image },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'experience', label: 'Experience & Skills', icon: Briefcase },
  { id: 'inbox', label: 'Inbox & Komentar', icon: Inbox },
];

export function AdminPage({ onNavigateHome }: AdminPageProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [unreadCount, setUnreadCount] = useState(0);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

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

    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (nextSession && !isOwnerSession(nextSession)) {
        void signOutAdmin();
        setSession(null);
        return;
      }
      setSession(nextSession);
    });
    return () => data.subscription.unsubscribe();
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <aside className="lg:col-span-3 lg:sticky lg:top-6 glass-panel rounded-2xl p-5 space-y-6">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-text-secondary/15">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-text-primary text-background flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-text-primary truncate">Rafa Admin</p>
                      <p className="text-[11px] font-mono text-text-secondary truncate">
                        {session.user.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle tema"
                    className="p-2 rounded-xl border border-text-secondary/20 hover:border-text-primary text-text-primary shrink-0"
                  >
                    {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </button>
                </div>

                <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                          active
                            ? 'bg-text-primary text-background shadow-sm'
                            : 'text-text-secondary hover:text-text-primary hover:bg-text-secondary/10'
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
                                ? 'bg-background text-text-primary'
                                : 'bg-text-primary text-background'
                            }`}
                          >
                            {unreadCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>

                <div className="pt-4 border-t border-text-secondary/15 flex lg:flex-col gap-2">
                  <button
                    type="button"
                    onClick={onNavigateHome}
                    className="flex-1 inline-flex items-center justify-center lg:justify-start gap-2 px-3.5 py-2.5 rounded-xl border border-text-secondary/20 hover:border-text-primary text-xs font-bold text-text-primary transition-colors"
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

              <main className="lg:col-span-9 min-w-0">
                {activeTab === 'dashboard' && (
                  <AdminDashboardTab onNotify={notify} onUnreadCountChange={setUnreadCount} />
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
