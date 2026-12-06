import { Award, FileBadge2, FolderGit2 } from 'lucide-react';
import { projectsData } from '@/data/projectsData';
import { achievementsData, certificatesData } from '@/data/certificatesData';

/**
 * Automated summary statistics calculated directly from data arrays.
 */
export function StatsRow() {
  const stats = [
    {
      label: 'Total Projects',
      value: projectsData.length,
      icon: <FolderGit2 className="w-5 h-5 text-blue-400" />,
      href: '#portfolio',
    },
    {
      label: 'Certificates',
      value: certificatesData.length,
      icon: <FileBadge2 className="w-5 h-5 text-blue-400" />,
      href: '#portfolio',
    },
    {
      label: 'Achievements',
      value: achievementsData.length,
      icon: <Award className="w-5 h-5 text-blue-400" />,
      href: '#portfolio',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((stat) => (
        <a
          key={stat.label}
          href={stat.href}
          className="group bg-[#0B1120]/80 backdrop-blur-md border border-white/10 hover:border-blue-400/35 rounded-2xl p-5 flex items-center justify-between transition-colors"
        >
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold text-slate-100">{stat.value}</p>
            <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
              {stat.label}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-400/20 group-hover:bg-blue-500/15 transition-colors">
            {stat.icon}
          </div>
        </a>
      ))}
    </div>
  );
}
