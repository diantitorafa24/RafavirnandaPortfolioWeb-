import type { TechStackItem } from '@/types/portfolio.types';

/**
 * Daftar teknologi yang dikuasai pada bidang Web Development & Network Engineering.
 */
export const techStackData: TechStackItem[] = [
  { id: 'react', name: 'React', category: 'Frontend', iconName: 'Code2' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', iconName: 'FileCode2' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', iconName: 'Palette' },
  { id: 'threejs', name: 'Three.js', category: 'Frontend', iconName: 'Box' },
  { id: 'nodejs', name: 'Node.js', category: 'Backend & Database', iconName: 'Server' },
  { id: 'supabase', name: 'Supabase', category: 'Backend & Database', iconName: 'Database' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Backend & Database', iconName: 'HardDrive' },
  { id: 'mikrotik', name: 'MikroTik RouterOS', category: 'Networking & Infra', iconName: 'Router' },
  { id: 'cisco', name: 'Cisco Networking', category: 'Networking & Infra', iconName: 'Network' },
  { id: 'linux', name: 'Linux Server', category: 'Networking & Infra', iconName: 'Terminal' },
  { id: 'git', name: 'Git & GitHub', category: 'Tools', iconName: 'GitBranch' },
  { id: 'vite', name: 'Vite', category: 'Tools', iconName: 'Zap' },
];
