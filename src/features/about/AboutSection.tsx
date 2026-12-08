import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, MapPin, Phone, User } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { profileData } from '@/data/profileData';

/**
 * About Me section matching ryhar.my.id: portrait card on left (lg:col-span-5),
 * Who Am I / My Approach / Education / Personal Details on right (lg:col-span-7).
 */
export function AboutSection() {
  const { personalDetails, education, interests, whoAmI, myApproach } = profileData;
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background overflow-hidden border-t border-text-secondary/10"
    >
      <div className="px-6 md:px-12">
        <SectionHeader eyebrow="Discover" title="About Me" className="px-0" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 px-6 md:px-12">
        {/* Left: Portrait Card (matching ryhar.my.id) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-start relative">
          <motion.div
            initial={{ opacity: 0, filter: 'blur(8px)', y: 24 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[350px] lg:max-w-[450px] relative"
          >
            <div className="relative z-10 p-2 bg-background border border-text-secondary/10 rounded-3xl shadow-2xl overflow-hidden aspect-[4/5] w-full group transition-all duration-500 hover:shadow-[0_20px_40px_-5px_rgb(0,0,0,0.15)] dark:hover:shadow-[0_20px_40px_-5px_rgba(255,255,255,0.05)] hover:-translate-y-1">
              {!imgError ? (
                <img
                  src={profileData.avatarUrl}
                  alt={profileData.fullName}
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 scale-100 group-hover:scale-105 grayscale group-hover:grayscale-0 hover:grayscale-0"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-thirdary text-4xl font-black text-text-primary">
                  RV
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500 rounded-3xl" />
            </div>

            <div className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 rounded-lg bg-thirdary border border-text-secondary/10 text-xs font-bold uppercase tracking-wider text-text-primary"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Who Am I, My Approach, Education & Personal Details */}
        <motion.div
          initial={{ opacity: 0, filter: 'blur(8px)', y: 24 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-10"
        >
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-text-primary tracking-tight">Who Am I</h3>
            <p className="text-text-secondary text-base leading-relaxed font-medium">{whoAmI}</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-text-primary tracking-tight">My Approach</h3>
            <p className="text-text-secondary text-base leading-relaxed font-medium">
              {myApproach}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-text-primary tracking-tight flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-text-secondary" />
              <span>Education</span>
            </h3>
            <div className="space-y-3">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-2xl bg-thirdary/40 border border-text-secondary/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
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
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-lg bg-background border border-text-secondary/15 text-text-primary shrink-0 self-start sm:self-center">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-thirdary/40 border border-text-secondary/10 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-text-secondary">
              Personal Details
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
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
                    <a href={`mailto:${personalDetails.email}`} className="hover:underline">
                      {personalDetails.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-text-secondary mt-0.5 shrink-0" />
                <div>
                  <dt className="text-xs text-text-secondary">WhatsApp</dt>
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
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
