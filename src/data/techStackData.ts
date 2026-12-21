import type { TechStackItem } from '@/types/portfolio.types';

/**
 * Daftar keahlian dan tools berdasarkan CV Rafadiantito Yuga Virnanda.
 */
export const techStackData: TechStackItem[] = [
  // Networking & Infrastructure
  { id: 'mikrotik', name: 'MikroTik RouterOS & Winbox', category: 'Networking & Infrastructure', iconName: 'Router' },
  { id: 'isp-mon', name: 'ISP Network Monitoring', category: 'Networking & Infrastructure', iconName: 'Activity' },
  { id: 'troubleshoot', name: 'Network Troubleshooting', category: 'Networking & Infrastructure', iconName: 'Wrench' },
  { id: 'tcpip', name: 'LAN, TCP/IP & IP Addressing', category: 'Networking & Infrastructure', iconName: 'Network' },
  { id: 'odp-ont', name: 'ODP & ONT / Modem', category: 'Networking & Infrastructure', iconName: 'Server' },
  { id: 'fo', name: 'Fiber Optic & FO Splicing', category: 'Networking & Infrastructure', iconName: 'Cable' },
  { id: 'utp', name: 'UTP Cabling & RJ45 Crimping', category: 'Networking & Infrastructure', iconName: 'Cpu' },
  { id: 'vlan-routing', name: 'VLAN, Routing & Switching', category: 'Networking & Infrastructure', iconName: 'Network' },
  { id: 'cctv-rack', name: 'CCTV, AP & Server Rack', category: 'Networking & Infrastructure', iconName: 'Server' },

  // Web Development
  { id: 'php-laravel', name: 'PHP & Laravel Framework', category: 'Web Development', iconName: 'Code2' },
  { id: 'react-ts', name: 'React & TypeScript', category: 'Web Development', iconName: 'FileCode2' },
  { id: 'javascript', name: 'JavaScript (ES6+)', category: 'Web Development', iconName: 'FileCode2' },
  { id: 'html-css', name: 'HTML5 & CSS3', category: 'Web Development', iconName: 'Layout' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Web Development', iconName: 'Palette' },
  { id: 'bootstrap', name: 'Bootstrap 5', category: 'Web Development', iconName: 'Palette' },
  { id: 'mysql', name: 'MySQL & Database CRUD', category: 'Web Development', iconName: 'Database' },
  { id: 'rest-api', name: 'RESTful API & JSON', category: 'Web Development', iconName: 'Globe' },

  // Automation & Tools
  { id: 'n8n', name: 'n8n Workflow Automation', category: 'Automation & Tools', iconName: 'Workflow' },
  { id: 'telegram-api', name: 'Telegram Bot API', category: 'Automation & Tools', iconName: 'Bot' },
  { id: 'git', name: 'Git & GitHub', category: 'Automation & Tools', iconName: 'GitBranch' },
  { id: 'vscode-xampp', name: 'VS Code, XAMPP & Composer', category: 'Automation & Tools', iconName: 'Terminal' },
  { id: 'google-tools', name: 'Google Sheets & Maps', category: 'Automation & Tools', iconName: 'Sheet' },
  { id: 'linux-ssh', name: 'Linux CLI, SSH & Postman', category: 'Automation & Tools', iconName: 'Terminal' },
];
