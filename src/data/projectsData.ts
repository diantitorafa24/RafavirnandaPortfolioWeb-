import type { ProjectItem } from '@/types/portfolio.types';

/**
 * Daftar proyek portfolio.
 * Silakan tambah atau ubah entri di array ini sesuai proyek nyata Anda.
 */
export const projectsData: ProjectItem[] = [
  {
    id: 'rafavirnanda-portfolio',
    title: 'Personal Portfolio & 3D Lanyard',
    shortDescription:
      'Website portfolio interaktif dengan kartu ID 3D berbasis fisika dan kolom komentar real-time.',
    fullDescription:
      'Dibangun menggunakan React, TypeScript, Tailwind CSS, dan React Three Fiber untuk menghadirkan kartu lanyard 3D yang bisa ditarik dan berayun secara realistis, serta terintegrasi dengan Supabase untuk form kontak dan buku tamu.',
    features: [
      'Simulasi fisika tali dan kartu ID 3D interaktif',
      'Komentar pengunjung real-time dengan upload foto profil maks. 5 MB',
      'Form kontak dengan proteksi honeypot dan notifikasi status',
      'Desain responsif untuk layar mobile hingga desktop',
    ],
    techStack: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Supabase'],
    thumbnailUrl: '/images/projects/portfolio-3d.jpg',
    repoUrl: 'https://github.com/diantitorafa24/RafavirnandaPortfolioWeb-',
    year: '2026',
  },
  {
    id: 'netmon-dashboard',
    title: 'Network Monitoring & VLAN Manager',
    shortDescription:
      'Dashboard pemantauan status perangkat jaringan lokal, latensi ICMP, dan dokumentasi alokasi VLAN.',
    fullDescription:
      'Aplikasi web internal untuk memantau ketersediaan router, switch, dan server lokal secara terpusat. Membantu administrator jaringan mencatat subnet, gateway, serta mendeteksi gangguan koneksi lebih cepat.',
    features: [
      'Pemantauan uptime host & latensi ping berkala',
      'Tabel inventaris IP address dan pemetaan VLAN',
      'Log insiden jaringan dengan filter status perangkat',
    ],
    techStack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Linux'],
    thumbnailUrl: '/images/projects/network-monitor.jpg',
    repoUrl: 'https://github.com/diantitorafa24',
    year: '2025',
  },
  {
    id: 'mikrotik-hotspot-portal',
    title: 'Captive Portal & Bandwidth Profiles',
    shortDescription:
      'Halaman login hotspot MikroTik responsif dengan manajemen profil bandwidth dan voucher.',
    fullDescription:
      'Antarmuka captive portal ringan yang dirancang agar cepat dimuat pada perangkat mobile pengguna, lengkap dengan informasi paket akses dan halaman status koneksi aktif.',
    features: [
      'UI login ringan dan responsif untuk perangkat mobile',
      'Halaman status sesi aktif dan sisa kuota waktu',
      'Integrasi konfigurasi profil user MikroTik RouterOS',
    ],
    techStack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'MikroTik'],
    thumbnailUrl: '/images/projects/hotspot-portal.jpg',
    repoUrl: 'https://github.com/diantitorafa24',
    year: '2024',
  },
];
