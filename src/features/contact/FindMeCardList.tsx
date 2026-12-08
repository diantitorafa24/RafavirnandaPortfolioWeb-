import { ArrowUpRight, Github, Instagram, Mail, MessageCircle, Music2 } from 'lucide-react';
import { profileData, type SocialLink } from '@/data/profileData';

function getPlatformIcon(platform: SocialLink['platform']) {
  const cls = 'w-4 h-4 text-text-primary';
  switch (platform) {
    case 'GitHub':
      return <Github className={cls} />;
    case 'Instagram':
      return <Instagram className={cls} />;
    case 'TikTok':
      return <Music2 className={cls} />;
    case 'WhatsApp':
      return <MessageCircle className={cls} />;
    case 'Email':
      return <Mail className={cls} />;
  }
}

/**
 * Clickable social media cards under "Connect".
 */
export function FindMeCardList() {
  return (
    <div className="pt-6 border-t border-text-secondary/15 space-y-3">
      <p className="font-mono text-xs uppercase tracking-widest font-bold text-text-secondary">
        Connect
      </p>
      <div className="space-y-2.5">
        {profileData.socialLinks.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-background border border-text-secondary/15 hover:border-text-primary transition-all"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-lg bg-thirdary border border-text-secondary/10 shrink-0">
                {getPlatformIcon(social.platform)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-text-primary truncate">{social.label}</p>
                <p className="font-mono text-xs text-text-secondary truncate">{social.handle}</p>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-text-secondary group-hover:text-text-primary transition-colors shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}
