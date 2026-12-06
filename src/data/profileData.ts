export interface SocialLink {
  id: string;
  platform: 'GitHub' | 'Instagram' | 'TikTok' | 'LinkedIn' | 'Email';
  label: string;
  handle: string;
  url: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  major: string;
  period: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  roles: string[];
  heroBio: string;
  aboutGreeting: string;
  aboutParagraphs: string[];
  lanyard: {
    badgeRole: string;
    heroWord: string;
    verticalLabel: string;
    footerMotto: string;
    avatarCutoutUrl: string;
  };
  aboutImages: {
    defaultUrl: string;
    hoverUrl: string;
  };
  socialLinks: SocialLink[];
  education: EducationItem[];
  experience: ExperienceItem[];
  spotifyEmbedUrl: string;
  ambientAudioUrl: string;
}

/**
 * Data profil utama pemilik portfolio.
 * Silakan sesuaikan nilai di file ini jika ingin memperbarui biodata, foto, atau tautan.
 */
export const profileData: ProfileData = {
  fullName: 'Rafadiantito Yuga Virnanda',
  shortName: 'Rafavirnanda',
  roles: ['Web Developer', 'Network Engineer'],
  heroBio:
    'Membangun aplikasi web yang rapi dan mengelola infrastruktur jaringan yang andal. Tertarik pada pengembangan antarmuka modern, sistem terdistribusi, dan otomasi jaringan.',
  aboutGreeting: 'Halo, saya Rafavirnanda.',
  aboutParagraphs: [
    'Saya Rafadiantito Yuga Virnanda, seorang Web Developer dan Network Engineer yang fokus merancang antarmuka web yang cepat sekaligus memahami fondasi jaringan di baliknya.',
    'Di luar menulis kode React dan TypeScript, saya sering bereksperimen dengan konfigurasi router, firewall, dan server Linux agar layanan tetap stabil dan aman.',
  ],
  lanyard: {
    badgeRole: 'WEB & NET',
    heroWord: 'DEVELOPER',
    verticalLabel: 'WEB & NETWORK ENG.',
    footerMotto: 'Build clean. Route smart.',
    avatarCutoutUrl: '/images/avatar-primary.png',
  },
  aboutImages: {
    defaultUrl: '/images/avatar-about-default.jpg',
    hoverUrl: '/images/avatar-about-hover.jpg',
  },
  socialLinks: [
    {
      id: 'github',
      platform: 'GitHub',
      label: 'GitHub',
      handle: '@diantitorafa24',
      url: 'https://github.com/diantitorafa24',
    },
    {
      id: 'instagram',
      platform: 'Instagram',
      label: 'Instagram',
      handle: '@rafavirnanda',
      url: 'https://instagram.com/',
    },
    {
      id: 'tiktok',
      platform: 'TikTok',
      label: 'TikTok',
      handle: '@rafavirnanda',
      url: 'https://tiktok.com/',
    },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Silakan isi nama institusi / sekolah / universitas',
      major: 'Teknik Komputer & Jaringan / Informatika',
      period: '2022 — Sekarang',
      description: 'Fokus pada pengembangan aplikasi web dan administrasi jaringan komputer.',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Web Developer & Network Engineer',
      organization: 'Freelance / Project Mandiri',
      period: '2023 — Sekarang',
      description: 'Merancang website modern berbasis React/TypeScript serta menangani setup jaringan lokal dan server.',
    },
  ],
  spotifyEmbedUrl: '',
  ambientAudioUrl: '/audio/ambient-space.mp3',
};
