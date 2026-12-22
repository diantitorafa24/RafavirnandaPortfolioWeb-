export interface CertificateItem {
  id: string;
  replacedStaticId?: string;
  title: string;
  issuer: string;
  certificateNumber: string;
  issueDate: string;
  verifyUrl: string;
  imageUrl: string;
  description: string;
}

/**
 * Daftar sertifikat resmi milik Rafadiantito Yuga Virnanda.
 */
export const certificatesData: CertificateItem[] = [
  {
    id: 'idn-mikrotik-dasar',
    title: 'Mikrotik Dasar',
    issuer: 'ID-Networkers (IDN.ID) — Learning Portal',
    certificateNumber: 'LIDN-4135420473',
    issueDate: '30 September 2026',
    verifyUrl: 'https://learn.idn.id/sertifikat',
    imageUrl: '/images/certificates/idn-mikrotik-dasar.svg',
    description:
      'Sertifikat kelulusan atas penyelesaian seluruh materi, kuis, tugas, dan lab praktik pada kursus Mikrotik Dasar (ID-Networkers / learn.idn.id).',
  },
  {
    id: 'idn-cisco-dasar',
    title: 'Cisco Dasar',
    issuer: 'ID-Networkers (IDN.ID) — Learning Portal',
    certificateNumber: 'LIDN-9324196540',
    issueDate: '30 September 2026',
    verifyUrl: 'https://learn.idn.id/sertifikat',
    imageUrl: '/images/certificates/idn-cisco-dasar.svg',
    description:
      'Sertifikat kelulusan atas penyelesaian seluruh materi, kuis, tugas, dan lab praktik pada kursus Cisco Dasar (ID-Networkers / learn.idn.id).',
  },
];
