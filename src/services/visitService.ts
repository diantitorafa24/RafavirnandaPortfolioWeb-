import { isSupabaseConfigured, supabase } from './supabaseClient';

const VISIT_SESSION_KEY = 'rv_visit_tracked';

function detectBrowser(ua: string): string {
  if (/Edg\//i.test(ua)) return 'Edge';
  if (/OPR\//i.test(ua) || /Opera/i.test(ua)) return 'Opera';
  if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) return 'Chrome';
  if (/Firefox\//i.test(ua)) return 'Firefox';
  if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) return 'Safari';
  return 'Other';
}

function detectDevice(width: number, ua: string): string {
  if (/Mobi|Android|iPhone|iPad|iPod/i.test(ua) || width < 768) {
    return 'Mobile';
  }
  return 'Desktop';
}

function formatReferrer(raw: string): string {
  const params = new URLSearchParams(window.location.search);
  const campaign = params.get('utm_source') || params.get('ref');
  if (campaign && campaign.trim()) {
    return `Ref: ${campaign.trim().slice(0, 40)}`;
  }

  if (!raw) return 'Direct';
  try {
    const parsed = new URL(raw);
    if (parsed.hostname === window.location.hostname) return 'Internal';
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return 'Direct';
  }
}

/**
 * Records a privacy-friendly page visit once per browser session for owner analytics.
 */
export async function trackPageVisit(): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  if (window.location.pathname.startsWith('/admin')) return;
  if (/bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent)) return;

  try {
    if (sessionStorage.getItem(VISIT_SESSION_KEY)) return;

    const ua = navigator.userAgent;
    const { error } = await supabase.from('site_visits').insert({
      page_path: window.location.pathname || '/',
      referrer: formatReferrer(document.referrer),
      device_type: detectDevice(window.innerWidth, ua),
      browser: detectBrowser(ua),
      screen_size: `${window.innerWidth}x${window.innerHeight}`,
    });

    if (!error) {
      sessionStorage.setItem(VISIT_SESSION_KEY, '1');
    }
  } catch {
    // Non-blocking: never interrupt visitor experience
  }
}
