export interface FieldProjectItem {
  id: string;
  client: string;
  locationId: string;
  locationEn: string;
  scopeId: string;
  scopeEn: string;
  technologies: string[];
  responsibilitiesId: string[];
  responsibilitiesEn: string[];
}

/**
 * Real field infrastructure & ISP network projects by Rafavirnanda.
 */
export const fieldProjectsData: FieldProjectItem[] = [
  {
    id: 'fp-mdi-telkominfra',
    client: 'MDI TelkomInfra',
    locationId: 'Jakarta',
    locationEn: 'Jakarta',
    scopeId: 'Migrasi Rak Server & Penataan Jaringan',
    scopeEn: 'Server Rack Migration & Network Cabling',
    technologies: ['Rack Server', 'LAN Cabling', 'Patch Panel', 'Switching', 'Labeling'],
    responsibilitiesId: [
      'Migrasi perangkat rak server di lokasi MDI TelkomInfra Jakarta',
      'Penataan dan manajemen ulang kabel jaringan antar perangkat',
      'Pelabelan port dan jalur kabel untuk kemudahan maintenance',
      'Verifikasi koneksi fisik dan stabilitas link pasca-migrasi',
    ],
    responsibilitiesEn: [
      'Server rack equipment migration at MDI TelkomInfra Jakarta',
      'Structured network cable management and re-routing',
      'Port and cable path labeling for easier maintenance',
      'Post-migration physical link and connectivity verification',
    ],
  },
  {
    id: 'fp-osave-tangerang',
    client: 'OSAVE',
    locationId: 'Tangerang',
    locationEn: 'Tangerang',
    scopeId: 'Perakitan Rack Server & Access Point',
    scopeEn: 'Server Rack Assembly & Access Point Deployment',
    technologies: ['Rack Server', 'Access Point', 'UTP & RJ45', 'Crimping', 'Wi-Fi'],
    responsibilitiesId: [
      'Perakitan fisik rack server untuk infrastruktur lokal OSAVE',
      'Instalasi dan penempatan titik Access Point di area operasional',
      'Penarikan kabel UTP LAN dan crimping konektor RJ45',
      'Pengujian jangkauan sinyal dan konektivitas jaringan lokal',
    ],
    responsibilitiesEn: [
      'Physical server rack assembly for OSAVE local infrastructure',
      'Access Point installation and coverage placement',
      'UTP LAN cable pulling and RJ45 connector crimping',
      'Signal coverage and local network connectivity testing',
    ],
  },
  {
    id: 'fp-bin-project',
    client: 'Proyek BIN',
    locationId: 'Jakarta',
    locationEn: 'Jakarta',
    scopeId: 'Instalasi CCTV & Sistem Audio',
    scopeEn: 'CCTV & Audio System Installation',
    technologies: ['CCTV', 'Audio System', 'Speaker', 'LAN Cabling', 'Hardware Setup'],
    responsibilitiesId: [
      'Pemasangan unit kamera CCTV pada titik pemantauan strategis',
      'Instalasi perangkat speaker dan sistem audio gedung',
      'Penarikan jalur kabel daya dan data perangkat keamanan',
      'Pengujian tampilan kamera serta kualitas output audio',
    ],
    responsibilitiesEn: [
      'CCTV camera installation at strategic monitoring points',
      'Building speaker and audio system deployment',
      'Power and data cabling for security hardware',
      'Camera feed and audio output verification testing',
    ],
  },
  {
    id: 'fp-disa-noc',
    client: 'PT Digital Inovasi Solusi Asia (DISA)',
    locationId: 'Babelan – Bekasi',
    locationEn: 'Babelan – Bekasi',
    scopeId: 'Operasional NOC ISP & Maintenance ODP/ONT',
    scopeEn: 'ISP NOC Operations & ODP/ONT Maintenance',
    technologies: ['MikroTik Winbox', 'ODP & ONT', 'Fiber Optic', 'ISP Topology', 'Troubleshooting'],
    responsibilitiesId: [
      'Monitoring kestabilan trafik dan koneksi pelanggan via MikroTik Winbox',
      'Identifikasi anomali disconnect/reconnect dan pelacakan ODP aktif',
      'Pengecekan kondisi fisik modem ONT serta jalur Fiber Optic',
      'Koordinasi tiket gangguan antara tim NOC dan teknisi lapangan',
    ],
    responsibilitiesEn: [
      'Monitoring customer traffic stability via MikroTik Winbox',
      'Detecting disconnect/reconnect anomalies and active ODP mapping',
      'Inspecting ONT modem health and Fiber Optic link status',
      'Coordinating incident tickets between NOC and field technicians',
    ],
  },
];
