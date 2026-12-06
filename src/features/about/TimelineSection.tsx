import { Briefcase, GraduationCap } from 'lucide-react';
import { profileData } from '@/data/profileData';

/**
 * Displays Education and Experience history in a balanced 2-column grid.
 */
export function TimelineSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Education */}
      <div className="bg-[#0B1120]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400">
            <GraduationCap className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-semibold text-slate-100">Education</h3>
        </div>

        <div className="space-y-4">
          {profileData.education.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-slate-900/50 border border-white/5 space-y-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-sm text-slate-100">{item.institution}</p>
                <span className="font-mono text-xs text-blue-400">{item.period}</span>
              </div>
              <p className="text-xs font-medium text-slate-300">{item.major}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="bg-[#0B1120]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400">
            <Briefcase className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-semibold text-slate-100">Experience</h3>
        </div>

        <div className="space-y-4">
          {profileData.experience.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-slate-900/50 border border-white/5 space-y-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-sm text-slate-100">{item.role}</p>
                <span className="font-mono text-xs text-blue-400">{item.period}</span>
              </div>
              <p className="text-xs font-medium text-slate-300">{item.organization}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
