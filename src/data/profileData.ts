export interface SocialLink {
  id: string;
  platform: 'GitHub' | 'Instagram' | 'TikTok' | 'WhatsApp' | 'Email';
  label: string;
  handle: string;
  url: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  major: string;
  period: string;
  description?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ProfileData {
  brandName: string;
  fullName: string;
  shortName: string;
  roles: string[];
  heroBio: string;
  heroBadges: string[];
  avatarUrl: string;
  whoAmI: string;
  myApproach: string;
  personalDetails: {
    fullName: string;
    domicile: string;
    email: string;
    whatsapp: string;
    whatsappUrl: string;
    educationLevel: string;
    status: string;
  };
  interests: string[];
  socialLinks: SocialLink[];
  education: EducationItem[];
  experience: ExperienceItem[];
}

/**
 * Data profil pribadi Rafadiantito Yuga Virnanda (dari CV PDF & catatan profil MD).
 */
export const profileData: ProfileData = {
  brandName: 'Rafavirnanda',
  fullName: 'Rafadiantito Yuga Virnanda',
  shortName: 'Rafa',
  roles: ['NOC Engineer', 'Web Developer', 'Workflow Automation'],
  heroBio:
    'Siswa kelas XII Rekayasa Perangkat Lunak (SMKN 6 Kota Bekasi) dengan pengalaman kerja nyata di divisi Network Operations Center (NOC) PT Digital Inovasi Solusi Asia (DISA). Fokus pada monitoring jaringan ISP, pengembangan web, dan automasi workflow.',
  heroBadges: [
    'NOC Engineer @ PT DISA',
    'RPL — SMKN 6 Kota Bekasi',
    'MikroTik • Laravel • n8n',
  ],
  avatarUrl: '/images/avatar-about-default.jpg',
  whoAmI:
    'Saya adalah siswa kelas XII Rekayasa Perangkat Lunak di SMKN 6 Kota Bekasi yang memulai karier industri melalui program PKL di PT Digital Inovasi Solusi Asia (DISA), lalu direkrut langsung sebagai staff Network Operations Center (NOC) dengan izin resmi sekolah.',
  myApproach:
    'Saya menggabungkan ketelitian operasional jaringan ISP—mulai dari monitoring MikroTik Winbox hingga instalasi perangkat lapangan—dengan pengembangan web (PHP, Laravel, MySQL) dan automasi workflow berbasis n8n serta Telegram Bot API.',
  personalDetails: {
    fullName: 'Rafadiantito Yuga Virnanda',
    domicile: 'Bekasi, Jawa Barat',
    email: 'diantitorafa24@gmail.com',
    whatsapp: '088976625331',
    whatsappUrl: 'https://wa.me/6288976625331',
    educationLevel: 'SMKN 6 Kota Bekasi (RPL, 2024–2027)',
    status: 'Active — NOC Engineer & Student',
  },
  interests: [
    'Network Engineering',
    'Web Development',
    'AI & Automation',
    'Cybersecurity',
    'Open Source',
  ],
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
      handle: '@rafavirnanda_',
      url: 'https://www.instagram.com/rafavirnanda_/',
    },
    {
      id: 'tiktok',
      platform: 'TikTok',
      label: 'TikTok',
      handle: '@rfayv_',
      url: 'https://www.tiktok.com/@rfayv_',
    },
    {
      id: 'whatsapp',
      platform: 'WhatsApp',
      label: 'WhatsApp',
      handle: '088976625331',
      url: 'https://wa.me/6288976625331',
    },
  ],
  education: [
    {
      id: 'edu-smk',
      institution: 'SMK Negeri 6 Kota Bekasi',
      major: 'Rekayasa Perangkat Lunak (RPL)',
      period: '2024 – 2027',
      description: 'Siswa Kelas XII Semester 1 dengan izin khusus sekolah untuk bekerja di industri ISP.',
    },
    {
      id: 'edu-smp',
      institution: 'SMP Negeri 8 Tambun Selatan',
      major: 'Tambun Selatan, Bekasi',
      period: '2021 – 2024',
    },
    {
      id: 'edu-sd',
      institution: 'SD Negeri Duren Jaya XII',
      major: 'Bekasi',
      period: '2016 – 2021',
    },
  ],
  experience: [
    {
      id: 'exp-noc-emp',
      role: 'Network Operations Center (NOC) — Employment',
      organization: 'PT Digital Inovasi Solusi Asia (DISA)',
      location: 'Babelan – Bekasi',
      period: 'Oktober 2026 – Sekarang',
      highlights: [
        'Direkrut langsung oleh PT DISA setelah menyelesaikan program PKL.',
        'Monitoring stabilitas konektivitas jaringan pelanggan ISP via MikroTik Winbox.',
        'Memantau log jaringan untuk mendeteksi anomali trafik dan status disconnect/reconnect.',
        'Koordinasi tiket gangguan internet ke tim teknisi lapangan & rekapitulasi data ODP pelanggan.',
      ],
    },
    {
      id: 'exp-noc-pkl',
      role: 'Network Operations Center (NOC) Intern — PKL',
      organization: 'PT Digital Inovasi Solusi Asia (DISA)',
      location: 'Babelan – Bekasi',
      period: 'Juli – September 2026',
      highlights: [
        'Monitoring koneksi pelanggan via Winbox dan identifikasi pelanggan aktif berdasarkan ODP.',
        'Memeriksa kondisi fisik modem ONT pelanggan dan mempelajari topologi jaringan ISP (router, switch, ODP, ONT).',
        'Praktik penarikan kabel UTP LAN, crimping RJ45, dan dasar FO splicing.',
      ],
    },
    {
      id: 'exp-field-projects',
      role: 'Field Infrastructure & Server Migration Projects',
      organization: 'Proyek Lapangan (OSAVE Tangerang, MDI TelkomInfra Jakarta, BIN)',
      location: 'Jakarta & Tangerang',
      period: 'Oktober 2026',
      highlights: [
        'Migrasi Rak Server MDI TelkomInfra Jakarta (penarikan kabel, perakitan rack server, crimping LAN).',
        'Instalasi Access Point dan perakitan rack server pada proyek OSAVE Tangerang (16–24 Oktober 2026).',
        'Instalasi perangkat CCTV dan speaker pada proyek BIN (2–5 Oktober 2026).',
      ],
    },
  ],
};
