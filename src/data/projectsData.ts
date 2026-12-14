import type { ProjectItem } from '@/types/portfolio.types';

/**
 * Daftar proyek pilihan dari CV & catatan pribadi Rafavirnanda.
 */
export const projectsData: ProjectItem[] = [
  {
    id: 'cika-assistant',
    title: 'CIKA – Chat Intelligence & Knowledge Assistant',
    category: 'AI Chatbot',
    status: 'In Progress',
    shortDescription:
      'Bot Telegram terintegrasi n8n untuk otomatisasi modul pembelajaran yang terhubung dengan database MySQL.',
    fullDescription:
      'Asisten berbasis chat Telegram yang dirancang menggunakan workflow automation n8n dan database MySQL untuk membantu pengelolaan serta distribusi modul pembelajaran secara otomatis.',
    features: [
      'Integrasi Telegram Bot API dengan workflow n8n',
      'Penyimpanan dan query modul pembelajaran pada MySQL',
      'Alur respons otomatis untuk permintaan materi pengguna',
    ],
    techStack: ['n8n', 'Telegram Bot API', 'MySQL', 'REST API'],
    thumbnailUrl: '/images/projects/cika-bot.jpg',
    repoUrl: 'https://github.com/diantitorafa24',
    year: '2026',
    isFeatured: true,
  },
  {
    id: 'personal-portfolio-web',
    title: 'Personal Portfolio Website',
    category: 'Web Development',
    status: 'In Progress',
    shortDescription:
      'Website portofolio responsif yang dibangun dengan stack web modern serta versi Laravel, Blade, Bootstrap 5, dan MySQL.',
    fullDescription:
      'Proyek pengembangan website portofolio pribadi untuk menampilkan profil, riwayat PKL/kerja NOC, daftar proyek, serta integrasi form kontak dan buku tamu.',
    features: [
      'Layout responsif untuk perangkat mobile dan desktop',
      'Integrasi form kontak dan komentar pengunjung real-time',
      'Struktur kode modular yang mudah dirawat',
    ],
    techStack: ['PHP', 'Laravel', 'Blade', 'Bootstrap 5', 'MySQL'],
    thumbnailUrl: '/images/projects/portfolio-web.jpg',
    repoUrl: 'https://github.com/diantitorafa24/RafavirnandaPortfolioWeb-',
    year: '2026',
  },
  {
    id: 'disacloud-website',
    title: 'DisaCloud Website Development',
    category: 'Web Development',
    status: 'Prototype',
    shortDescription:
      'Prototipe website layanan ISP dengan identitas visual soft blue & coral yang bersih dan informatif.',
    fullDescription:
      'Perancangan antarmuka web prototipe untuk layanan internet service provider (ISP) dengan fokus pada keterbacaan paket layanan dan identitas visual modern.',
    features: [
      'Identitas visual soft blue & coral yang konsisten',
      'Struktur halaman informasi layanan ISP dan kontak',
      'Desain responsif untuk calon pelanggan',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
    thumbnailUrl: '/images/projects/disacloud.jpg',
    repoUrl: 'https://github.com/diantitorafa24',
    year: '2026',
  },
  {
    id: 'n8n-workflow-automation',
    title: 'n8n AI Workflow Automation',
    category: 'Automation',
    status: 'Prototype',
    shortDescription:
      'Otomasi Telegram Bot yang terintegrasi langsung dengan Google Sheets dan Google Calendar.',
    fullDescription:
      'Sistem automasi alur kerja menggunakan n8n untuk menghubungkan perintah Telegram Bot dengan pencatatan spreadsheet dan penjadwalan agenda secara otomatis.',
    features: [
      'Sinkronisasi data otomatis ke Google Sheets',
      'Pembuatan dan pengingat jadwal melalui Google Calendar',
      'Trigger instan berbasis Telegram Bot API',
    ],
    techStack: ['n8n', 'Telegram Bot API', 'Google Sheets', 'JSON'],
    thumbnailUrl: '/images/projects/n8n-automation.jpg',
    repoUrl: 'https://github.com/diantitorafa24',
    year: '2026',
  },
];
