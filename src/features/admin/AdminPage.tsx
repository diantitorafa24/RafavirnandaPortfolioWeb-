import { useCallback, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  ArrowLeft,
  Award,
  FolderKanban,
  Image,
  Inbox,
  LogOut,
  Moon,
  Sun,
} from 'lucide-react';
import { ThemeBackground } from '@/components/layout/ThemeBackground';
import { ToastNotification, type ToastState } from '@/components/ui/ToastNotification';
import { getAdminSession, signOutAdmin } from '@/services/adminService';
import { supabase } from '@/services/supabaseClient';
import { AdminCertificatesTab } from './AdminCertificatesTab';
import { AdminInboxTab } from './AdminInboxTab';
import { AdminLoginCard } from './AdminLoginCard';
import { AdminMediaTab } from './AdminMediaTab';
import { AdminProjectsTab } from './AdminProjectsTab';

type AdminTab = 'media' | 'projects' | 'certificates' | 'inbox';

interface AdminPageProps {
  onNavigateHome: () => void;
}

const TABS: Array<{ id: AdminTab; label: string; icon: typeof Image }> = [
  { id: 'media', label: 'Foto & Galeri', icon: Image },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'inbox', label: 'Inbox & Komentar', icon: Inbox },
];

export function AdminPage({ onNavigateHome }: AdminPageProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>('media');
  const [toast, setToast] = useState<ToastState | null>(null);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  const notify = useCallback((type: 'success' | 'error', message: string) => {
    setToast({ type, message });
  }, []);

  useEffect(() => {
    void getAdminSession().then((sess) => {
      setSession(sess);
      setCheckingAuth(false);
    });

    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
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
            Memeriksa sesi admin...
          </div>
        ) : !session ? (
          <AdminLoginCard
            onSuccess={() => void getAdminSession().then(setSession)}
            onBackHome={onNavigateHome}
          />
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
            <header className="glass-panel rounded-2xl p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="p-2.5 rounded-xl border border-text-secondary/20 hover:border-text-primary text-text-primary transition-colors"
                  aria-label="Kembali ke Portofolio"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-text-primary">
                    Admin Dashboard
                  </h1>
                  <p className="text-xs text-text-secondary truncate max-w-[220px] sm:max-w-none">
                    {session.user.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle tema"
                  className="p-2.5 rounded-xl border border-text-secondary/20 hover:border-text-primary text-text-primary"
                >
                  {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-text-primary text-background text-xs font-bold hover:opacity-90"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </header>

            <nav className="flex flex-wrap gap-2">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      active
                        ? 'bg-text-primary text-background shadow-md'
                        : 'glass-shard text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {activeTab === 'media' && <AdminMediaTab onNotify={notify} />}
            {activeTab === 'projects' && <AdminProjectsTab onNotify={notify} />}
            {activeTab === 'certificates' && <AdminCertificatesTab onNotify={notify} />}
            {activeTab === 'inbox' && <AdminInboxTab onNotify={notify} />}
          </div>
        )}
      </div>

      <ToastNotification toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default AdminPage;
