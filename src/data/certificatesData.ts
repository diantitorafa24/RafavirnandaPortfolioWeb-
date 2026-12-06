import type { AchievementItem, CertificateItem } from '@/types/portfolio.types';

/**
 * Daftar sertifikat keahlian dan pelatihan.
 * Ganti imageUrl dengan path gambar di public/images/certificates/ saat sudah tersedia.
 */
export const certificatesData: CertificateItem[] = [
  {
    id: 'cert-mikrotik',
    title: 'MikroTik Certified Network Associate (MTCNA) — Prep',
    issuer: 'Networking Lab / Pelatihan Jaringan',
    issueDate: '2025',
    imageUrl: '/images/certificates/mtcna.jpg',
  },
  {
    id: 'cert-frontend',
    title: 'Modern Web Development with React & TypeScript',
    issuer: 'Online Course / Bootcamp',
    issueDate: '2025',
    imageUrl: '/images/certificates/react-ts.jpg',
  },
];

/**
 * Daftar pencapaian atau penghargaan.
 * Ganti imageUrl dengan path gambar di public/images/achievements/ saat sudah tersedia.
 */
export const achievementsData: AchievementItem[] = [
  {
    id: 'ach-networking',
    title: 'Implementasi Jaringan Terstruktur Skala Lab',
    organizer: 'Proyek Mandiri / Praktikum',
    year: '2025',
    description:
      'Merancang segmentasi VLAN, routing statis/dinamis, dan manajemen firewall untuk simulasi jaringan multi-divisi.',
    imageUrl: '/images/achievements/network-lab.jpg',
  },
];
