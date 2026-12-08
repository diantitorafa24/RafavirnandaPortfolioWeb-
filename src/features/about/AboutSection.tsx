import { GraduationCap, Mail, MapPin, Phone, User } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { profileData } from '@/data/profileData';

/**
 * About Me section matching ryhar.my.id with Who Am I, My Approach,
 * Education timeline, Personal Details card, and Interests.
 */
export function AboutSection() {
  const { personalDetails, education, interests, whoAmI, myApproach } = profileData;

  return (
    <section
      id="about"
      className="scroll-mt-20 w-full max-w-7xl mx-auto py-20 md:py-28 px-6 md:px-12 bg-background border-t border-text-secondary/10"
    >
      <SectionHeader eyebrow="Discover" title="About Me" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: Narrative & Education */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-text-primary">Who Am I</h3>
            <p className="text-text-secondary text-sm sm:text-base leading-relaxed">{whoAmI}</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-text-primary">My Approach</h3>
            <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
              {myApproach}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-text-primary flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-text-secondary" />
              <span>Education</span>
            </h3>
            <div className="space-y-3">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-2xl bg-thirdary/60 border border-text-secondary/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-bold text-sm sm:text-base text-text-primary">
                      {edu.institution}
                    </p>
                    <p className="text-xs sm:text-sm text-text-secondary">{edu.major}</p>
                    {edu.description && (
                      <p className="text-xs text-text-secondary/80 mt-1">{edu.description}</p>
                    )}
                  </div>
                  <span className="font-mono text-xs font-semibold px-3 py-1 rounded-lg bg-background border border-text-secondary/15 text-text-primary shrink-0 self-start sm:self-center">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Personal Details & Interests */}
        <div className="lg:col-span-5 space-y-8">
          <div className="p-6 md:p-8 rounded-2xl bg-thirdary/60 border border-text-secondary/15 space-y-5">
            <h3 className="text-lg font-bold text-text-primary">Personal Details</h3>

            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-text-secondary mt-0.5 shrink-0" />
                <div>
                  <dt className="text-xs text-text-secondary">Full Name</dt>
                  <dd className="font-semibold text-text-primary">{personalDetails.fullName}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-text-secondary mt-0.5 shrink-0" />
                <div>
                  <dt className="text-xs text-text-secondary">Domicile</dt>
                  <dd className="font-semibold text-text-primary">{personalDetails.domicile}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-text-secondary mt-0.5 shrink-0" />
                <div>
                  <dt className="text-xs text-text-secondary">Email</dt>
                  <dd className="font-semibold text-text-primary break-all">
                    <a
                      href={`mailto:${personalDetails.email}`}
                      className="hover:underline"
                    >
                      {personalDetails.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-text-secondary mt-0.5 shrink-0" />
                <div>
                  <dt className="text-xs text-text-secondary">Phone / WhatsApp</dt>
                  <dd className="font-semibold text-text-primary">
                    <a
                      href={personalDetails.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {personalDetails.whatsapp}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="pt-3 border-t border-text-secondary/15 flex items-center justify-between gap-2">
                <span className="text-xs text-text-secondary">Status</span>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-text-primary">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  {personalDetails.status}
                </span>
              </div>
            </dl>
          </div>

          <div className="p-6 rounded-2xl bg-thirdary/60 border border-text-secondary/15 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-text-secondary">
              Interests
            </h3>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3.5 py-1.5 rounded-xl bg-background border border-text-secondary/15 text-xs font-semibold text-text-primary"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
