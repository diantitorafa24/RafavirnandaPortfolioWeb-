import { ArrowUpRight, Github, Instagram, Linkedin, Mail, Music2 } from 'lucide-react';
import { profileData, type SocialLink } from '@/data/profileData';

function getPlatformIcon(platform: SocialLink['platform']) {
  const cls = 'w-4 h-4 text-blue-400';
  switch (platform) {
    case 'GitHub':
      return <Github className={cls} />;
    case 'Instagram':
      return <Instagram className={cls} />;
    case 'TikTok':
      return <Music2 className={cls} />;
    case 'LinkedIn':
      return <Linkedin className={cls} />;
    case 'Email':
      return <Mail className={cls} />;
  }
}

/**
 * Clickable social media cards under the "Find Me" sub-section.
 */
export function FindMeCardList() {
  return (
    <div className="pt-6 border-t border-white/10 space-y-3">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">Find Me</p>
      <div className="space-y-2.5">
        {profileData.socialLinks.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/50 hover:bg-slate-800/75 border border-white/10 hover:border-blue-400/40 transition-all"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-400/20 shrink-0">
                {getPlatformIcon(social.platform)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-100 truncate">{social.label}</p>
                <p className="font-mono text-xs text-slate-400 truncate">{social.handle}</p>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}
