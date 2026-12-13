import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { profileData } from '@/data/profileData';

interface AboutSectionProps {
  aboutAvatarUrl?: string;
  whoAmI?: string;
  myApproach?: string;
  statusText?: string;
}

/**
 * About Me section matching ryhar.my.id: portrait on left, side-by-side Who Am I & My Approach,
 * clean borderless Personal Details grid, Education list, and subtle bottom watermark marquee.
 */
export function AboutSection({
  aboutAvatarUrl = profileData.avatarUrl,
  whoAmI = profileData.whoAmI,
  myApproach = profileData.myApproach,
  statusText = profileData.personalDetails.status,
}: AboutSectionProps) {
  const { personalDetails, education } = profileData;
  const [imgError, setImgError] = useState(false);

  const topWatermark = `Hello I'm ${profileData.brandName} `;
  const bottomWatermark = 'NOC Engineer & Web Developer ';

  return (
    <section
      id="about"
      className="scroll-mt-24 relative w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default overflow-hidden border-t border-text-secondary/10"
    >
      <div className="px-6 md:px-12">
        <SectionHeader eyebrow="Discover" title="About Me" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 px-6 md:px-12 items-start">
        {/* Left: Portrait Card */}
        <div className="lg:col-span-5 flex flex-col items-center justify-start relative">
          <motion.div
            initial={{ opacity: 0, filter: 'blur(8px)', y: 24 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[360px] lg:max-w-[430px] relative"
          >
            <div className="relative z-10 p-2 bg-background border border-text-secondary/15 rounded-2xl overflow-hidden aspect-[4/5] w-full group hover-card-lift">
              {!imgError ? (
                <img
                  src={aboutAvatarUrl}
                  alt={profileData.fullName}
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover rounded-xl transition-all duration-700 scale-100 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-thirdary rounded-xl text-4xl font-black text-text-primary">
                  RV
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right: Who Am I + My Approach (2 cols), Personal Details, Education */}
        <motion.div
          initial={{ opacity: 0, filter: 'blur(8px)', y: 24 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Side-by-side Who Am I & My Approach */}
          <div className="glass-panel hover-card-lift rounded-2xl p-6 md:p-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-base font-bold text-text-primary pb-2.5 mb-4 border-b border-text-secondary/20">
                Who Am I
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed font-medium">{whoAmI}</p>
            </div>

            <div>
              <h3 className="text-base font-bold text-text-primary pb-2.5 mb-4 border-b border-text-secondary/20">
                My Approach
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed font-medium">
                {myApproach}
              </p>
            </div>
          </div>

          {/* Personal Details (matching ryhar.my.id vertical accent bar + 2-col key/value grid) */}
          <div className="glass-panel hover-card-lift rounded-2xl p-6 md:p-7">
            <div className="flex items-center gap-3 pb-3 mb-6 border-b border-text-secondary/20">
              <span aria-hidden="true" className="w-1 h-5 bg-text-primary rounded-full" />
              <h3 className="text-base font-bold text-text-primary">Personal Details</h3>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-1">
                  Name
                </dt>
                <dd className="text-sm font-bold text-text-primary">{personalDetails.fullName}</dd>
              </div>

              <div>
                <dt className="text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-1">
                  Domicile
                </dt>
                <dd className="text-sm font-bold text-text-primary">{personalDetails.domicile}</dd>
              </div>

              <div>
                <dt className="text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-1">
                  Phone
                </dt>
                <dd className="text-sm font-bold text-text-primary">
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

              <div>
                <dt className="text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-1">
                  Education
                </dt>
                <dd className="text-sm font-bold text-text-primary">
                  {personalDetails.educationLevel}
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-1">
                  Email
                </dt>
                <dd className="text-sm font-bold text-text-primary break-all">
                  <a href={`mailto:${personalDetails.email}`} className="hover:underline">
                    {personalDetails.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-1">
                  Status
                </dt>
                <dd className="text-sm font-bold text-text-primary">{statusText}</dd>
              </div>
            </dl>
          </div>

          {/* Education History */}
          <div>
            <div className="flex items-center gap-3 pb-3 mb-5 border-b border-text-secondary/20">
              <span aria-hidden="true" className="w-1 h-5 bg-text-primary rounded-full" />
              <h3 className="text-base font-bold text-text-primary">Education History</h3>
            </div>
            <div className="space-y-3">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-2xl glass-shard hover-card-lift flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-bold text-sm text-text-primary">{edu.institution}</p>
                    <p className="text-xs text-text-secondary">{edu.major}</p>
                  </div>
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-lg bg-background border border-text-secondary/15 text-text-primary shrink-0 self-start sm:self-center">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle 2-row opposite-direction watermark marquee (top -> right, bottom -> left) */}
      <div
        aria-hidden="true"
        className="mt-16 overflow-hidden select-none pointer-events-none py-4 space-y-1"
      >
        <div className="flex animate-infinite-scroll-reverse text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.25] tracking-tight text-text-primary/[0.03] whitespace-nowrap py-1">
          <span>{topWatermark.repeat(6)}</span>
          <span>{topWatermark.repeat(6)}</span>
        </div>
        <div className="flex animate-infinite-scroll text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.25] tracking-tight text-text-primary/[0.03] whitespace-nowrap py-1">
          <span>{bottomWatermark.repeat(6)}</span>
          <span>{bottomWatermark.repeat(6)}</span>
        </div>
      </div>
    </section>
  );
}
