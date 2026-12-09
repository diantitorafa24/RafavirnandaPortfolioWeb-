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
  summary: string;
  highlights: string[];
  skills: string[];
}

export interface ProfileData {
  brandName: string;
  fullName: string;
  shortName: string;
  roles: string[];
  heroBio: string;
  heroBadges: string[];
  avatarUrl: string;
  heroAvatarUrl: string;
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
  heroAvatarUrl: '/images/avatar-hero-sticker.png',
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
      role: 'Network Operations Center (NOC)',
      organization: 'PT Digital Inovasi Solusi Asia (DISA)',
      location: 'Babelan – Bekasi',
      period: 'Oktober 2026 – Sekarang',
      summary:
        'Direkrut langsung oleh PT DISA setelah menyelesaikan program PKL untuk menjaga stabilitas jaringan pelanggan ISP, memantau anomali trafik melalui MikroTik Winbox, mengoordinasikan tiket gangguan dengan teknisi lapangan, serta merekapitulasi data ODP pelanggan aktif.',
      highlights: [
        'Monitoring stabilitas konektivitas jaringan pelanggan ISP via MikroTik Winbox.',
        'Deteksi anomali trafik & status disconnect/reconnect serta koordinasi teknisi lapangan.',
      ],
      skills: ['MikroTik RouterOS', 'Winbox', 'ISP Monitoring', 'ODP & ONT', 'Troubleshooting'],
    },
    {
      id: 'exp-noc-pkl',
      role: 'Network Operations Center (NOC) Intern — PKL',
      organization: 'PT Digital Inovasi Solusi Asia (DISA)',
      location: 'Babelan – Bekasi',
      period: 'Juli – September 2026',
      summary:
        'Menjalani Praktik Kerja Lapangan di divisi NOC dengan fokus pada pemantauan koneksi pelanggan berbasis ODP, pengecekan perangkat modem ONT, pemahaman topologi jaringan ISP (router, switch, ODP, ONT), serta praktik penarikan kabel UTP LAN, crimping RJ45, dan dasar FO splicing.',
      highlights: [
        'Identifikasi pelanggan aktif berdasarkan ODP dan pemeriksaan kondisi fisik modem ONT.',
        'Praktik penarikan kabel UTP LAN, crimping RJ45, dan dasar Fiber Optic splicing.',
      ],
      skills: ['UTP & RJ45', 'Fiber Optic', 'Topologi ISP', 'Winbox', 'ONT Modem'],
    },
    {
      id: 'exp-field-projects',
      role: 'Field Infrastructure & Server Migration',
      organization: 'Proyek Lapangan (MDI TelkomInfra • OSAVE • BIN)',
      location: 'Jakarta & Tangerang',
      period: 'Oktober 2026',
      summary:
        'Terlibat langsung dalam proyek instalasi infrastruktur jaringan dan server di lapangan, mencakup migrasi rak server MDI TelkomInfra di Jakarta, instalasi access point serta perakitan rack server OSAVE di Tangerang, hingga instalasi perangkat CCTV dan speaker pada proyek BIN.',
      highlights: [
        'Migrasi Rak Server MDI TelkomInfra Jakarta & perakitan rack server OSAVE Tangerang.',
        'Instalasi Access Point, penarikan kabel jaringan, serta pemasangan CCTV & speaker.',
      ],
      skills: ['Rack Server', 'Access Point', 'LAN Cabling', 'CCTV & Audio', 'Hardware Setup'],
    },
  ],
};
