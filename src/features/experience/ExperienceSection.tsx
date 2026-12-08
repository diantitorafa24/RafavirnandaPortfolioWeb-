import { Briefcase, MapPin } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { profileData } from '@/data/profileData';

/**
 * Work Experience section matching ryhar.my.id's clean list layout.
 */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 w-full max-w-7xl mx-auto py-20 md:py-28 px-6 md:px-12 bg-background border-t border-text-secondary/10"
    >
      <SectionHeader eyebrow="Career Path" title="Work Experience" />

      <div className="flex flex-col divide-y divide-text-secondary/15">
        {profileData.experience.map((item) => (
          <article
            key={item.id}
            className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start group"
          >
            <div className="lg:col-span-4 space-y-1.5">
              <span className="font-mono text-xs font-semibold text-text-secondary">
                {item.period}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-text-primary group-hover:translate-x-1 transition-transform">
                {item.role}
              </h3>
              <p className="text-sm font-semibold text-text-secondary flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 shrink-0" />
                <span>{item.organization}</span>
              </p>
              <p className="text-xs text-text-secondary/80 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{item.location}</span>
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="space-y-2.5 text-sm sm:text-base text-text-secondary leading-relaxed">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-text-primary mt-2.5 shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
