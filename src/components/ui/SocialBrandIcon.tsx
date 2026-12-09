import { useId } from 'react';
import { Mail } from 'lucide-react';
import type { SocialLink } from '@/data/profileData';

interface SocialBrandIconProps {
  platform: SocialLink['platform'];
  className?: string;
}

/**
 * Renders official full-color brand icons for TikTok, Instagram, GitHub, and WhatsApp.
 */
export function SocialBrandIcon({ platform, className = 'w-5 h-5' }: SocialBrandIconProps) {
  const uid = useId();

  switch (platform) {
    case 'TikTok':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <rect width="48" height="48" rx="12" fill="#000000" />
          {/* Cyan 3D offset layer */}
          <path
            d="M32.4 18.6a8.2 8.2 0 0 1-4.8-1.5v10.2a8.3 8.3 0 1 1-7.2-8.2v4.3a4.1 4.1 0 1 0 3 3.9V9.5h4.2a8.2 8.2 0 0 0 4.8 4.8v4.3Z"
            transform="translate(-1.3 -1)"
            fill="#25F4EE"
          />
          {/* Pink/Red 3D offset layer */}
          <path
            d="M32.4 18.6a8.2 8.2 0 0 1-4.8-1.5v10.2a8.3 8.3 0 1 1-7.2-8.2v4.3a4.1 4.1 0 1 0 3 3.9V9.5h4.2a8.2 8.2 0 0 0 4.8 4.8v4.3Z"
            transform="translate(1.3 1)"
            fill="#FE2C55"
          />
          {/* Core white musical note */}
          <path
            d="M32.4 18.6a8.2 8.2 0 0 1-4.8-1.5v10.2a8.3 8.3 0 1 1-7.2-8.2v4.3a4.1 4.1 0 1 0 3 3.9V9.5h4.2a8.2 8.2 0 0 0 4.8 4.8v4.3Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'Instagram': {
      const gradId = `ig-grad-${uid}`;
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <defs>
            <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
              <stop offset="0%" stopColor="#FDF497" />
              <stop offset="5%" stopColor="#FDF497" />
              <stop offset="45%" stopColor="#FD5949" />
              <stop offset="60%" stopColor="#D6249F" />
              <stop offset="90%" stopColor="#285AEB" />
            </radialGradient>
          </defs>
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <rect
            x="10.5"
            y="10.5"
            width="27"
            height="27"
            rx="7.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
          />
          <circle cx="24" cy="24" r="6.5" stroke="#FFFFFF" strokeWidth="3.2" />
          <circle cx="32.2" cy="15.8" r="2" fill="#FFFFFF" />
        </svg>
      );
    }

    case 'GitHub':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <circle cx="24" cy="24" r="22" fill="#000000" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 8.5C15.43 8.5 8.5 15.43 8.5 24c0 6.86 4.44 12.67 10.6 14.72.78.14 1.06-.34 1.06-.75 0-.37-.01-1.35-.02-2.65-4.31.94-5.22-2.08-5.22-2.08-.7-1.8-1.72-2.28-1.72-2.28-1.41-.96.11-.94.11-.94 1.56.11 2.38 1.6 2.38 1.6 1.38 2.37 3.63 1.69 4.52 1.29.14-1 .54-1.69.98-2.08-3.44-.39-7.06-1.72-7.06-7.66 0-1.69.61-3.07 1.6-4.16-.16-.39-.69-1.97.15-4.1 0 0 1.3-.42 4.26 1.59a14.9 14.9 0 0 1 3.88-.52c1.32.01 2.64.18 3.88.52 2.96-2.01 4.26-1.59 4.26-1.59.84 2.13.31 3.71.15 4.1.99 1.09 1.6 2.47 1.6 4.16 0 5.95-3.63 7.26-7.08 7.65.56.48 1.05 1.43 1.05 2.88 0 2.08-.02 3.76-.02 4.27 0 .41.28.9 1.07.75C35.07 36.66 39.5 30.86 39.5 24c0-8.57-6.93-15.5-15.5-15.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'WhatsApp':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <rect width="48" height="48" rx="12" fill="#25D366" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24.2 10.2c-7.5 0-13.6 6.1-13.6 13.6 0 2.4.6 4.7 1.8 6.8l-1.9 7 7.2-1.9c2 1.1 4.2 1.7 6.5 1.7 7.5 0 13.6-6.1 13.6-13.6 0-7.5-6.1-13.6-13.6-13.6Zm0 24.8c-2.1 0-4.1-.6-5.8-1.6l-.4-.2-4.3 1.1 1.1-4.2-.3-.4c-1.1-1.8-1.7-3.8-1.7-5.9 0-6.2 5.1-11.3 11.4-11.3 6.2 0 11.3 5.1 11.3 11.3 0 6.2-5.1 11.2-11.3 11.2Zm6.2-8.4c-.3-.2-2-.9-2.3-1.1-.3-.1-.5-.2-.7.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.2-.7.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.8-1-2.4-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8 0 1.6 1.2 3.2 1.4 3.4.2.2 2.4 3.6 5.8 5.1.8.3 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 2-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.7-.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'Email':
    default:
      return <Mail className={className} />;
  }
}
