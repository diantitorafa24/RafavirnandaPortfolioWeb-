import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  BadgeCheck,
  Compass,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { profileData } from '@/data/profileData';

const WHO_AM_I_EN =
  'I am a 12th-grade Software Engineering student at SMKN 6 Kota Bekasi who started my industry career through an internship program at PT Digital Inovasi Solusi Asia (DISA), and was subsequently hired directly as a Network Operations Center (NOC) staff member with official school approval.';

const MY_APPROACH_EN =
  'I combine operational precision in ISP networks—from MikroTik Winbox monitoring to field device installation—with web development (PHP, Laravel, MySQL) and workflow automation powered by n8n and the Telegram Bot API.';

interface AboutSectionProps {
  aboutAvatarUrl?: string;
  whoAmI?: string;
  myApproach?: string;
  statusText?: string;
}

/**
 * About Me section: clean white/navy/orange card layout with framed portrait on the left,
 * Who Am I & My Approach cards, structured Personal Details grid, and Education History.
 */
export function AboutSection({
  aboutAvatarUrl = profileData.avatarUrl,
  whoAmI = profileData.whoAmI,
  myApproach = profileData.myApproach,
  statusText = profileData.personalDetails.status,
}: AboutSectionProps) {
  const { lang, t } = useLanguage();
  const { personalDetails, education } = profileData;
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const marqueeShift = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  const isDefaultWhoAmI =
    whoAmI.trim() === profileData.whoAmI.trim() ||
    whoAmI.trim().startsWith('Saya adalah siswa');
  const isDefaultApproach =
    myApproach.trim() === profileData.myApproach.trim() ||
    myApproach.trim().startsWith('Saya menggabungkan');

  const displayedWhoAmI = lang === 'en' && isDefaultWhoAmI ? WHO_AM_I_EN : whoAmI;
  const displayedApproach = lang === 'en' && isDefaultApproach ? MY_APPROACH_EN : myApproach;

  const topWatermark = `Hello I'm ${profileData.brandName} `;
  const bottomWatermark = 'NOC Engineer & Web Developer ';

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-24 relative w-full max-w-7xl mx-auto py-16 md:py-24 cursor-default overflow-hidden"
    >
      <div className="px-6 md:px-12">
        <SectionHeader
          eyebrow={t('Tentang', 'Discover')}
          title={t('Tentang Saya', 'About Me')}
          subtitle={t(
            'Profil singkat, latar belakang pendidikan, dan pendekatan kerja saya di bidang jaringan serta pengembangan web.',
            'A brief overview of my background, education, and approach across networking and web development.'
          )}
        />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 px-6 md:px-12 items-start">
        {/* Left: Clean Framed Portrait Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5 lg:sticky lg:top-28 flex justify-center"
        >
          <div className="w-full max-w-[380px] lg:max-w-none bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="relative rounded-xl overflow-hidden aspect-[4/5] w-full bg-slate-100 dark:bg-slate-800 group">
              {!imgError ? (
                <img
                  src={aboutAvatarUrl}
                  alt={profileData.fullName}
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl font-black text-[#0B1D39] dark:text-white">
                  RV
                </div>
              )}
            </div>

            <div className="px-2 pt-3.5 pb-1.5 flex flex-wrap items-center justify-between gap-2.5">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0B1D39] dark:text-white truncate">
                  {personalDetails.fullName}
                </p>
                <p className="text-xs text-text-secondary flex items-center gap-1.5 mt-0.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                  <span className="truncate">{t(personalDetails.domicile, 'Bekasi, West Java')}</span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F97316]/10 text-[#F97316] border border-[#F97316]/20 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                {statusText}
              </span>
            </div>

            <div className="mt-2.5 mx-2 pt-3 pb-1 border-t border-slate-100 dark:border-slate-800">
              <p className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#F97316] mb-1">
                Motto
              </p>
              <p className="text-xs italic text-text-secondary leading-relaxed">
                &ldquo;
                {t(
                  'Jaringan stabil, kode rapi, dan terus berkembang di setiap tantangan.',
                  'Reliable networks, clean code, and continuous growth in every challenge.'
                )}
                &rdquo;
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: Structured Bio, Personal Details & Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Who Am I & My Approach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-[#F97316]/40 transition-colors">
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="w-8 h-8 rounded-lg bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </span>
                <h3 className="text-base font-bold text-[#0B1D39] dark:text-white">
                  {t('Siapa Saya', 'Who Am I')}
                </h3>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                {displayedWhoAmI}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-[#F97316]/40 transition-colors">
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="w-8 h-8 rounded-lg bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" />
                </span>
                <h3 className="text-base font-bold text-[#0B1D39] dark:text-white">
                  {t('Pendekatan Saya', 'My Approach')}
                </h3>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                {displayedApproach}
              </p>
            </div>
          </div>

          {/* Personal Details */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 pb-3.5 mb-5 border-b border-slate-200 dark:border-slate-800">
              <span aria-hidden="true" className="w-1 h-5 bg-[#F97316] rounded-full" />
              <h3 className="text-base font-bold text-[#0B1D39] dark:text-white">
                {t('Detail Pribadi', 'Personal Details')}
              </h3>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
                <User className="w-4 h-4 text-[#F97316] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                    {t('Nama', 'Name')}
                  </dt>
                  <dd className="text-sm font-semibold text-[#0B1D39] dark:text-white mt-0.5">
                    {personalDetails.fullName}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
                <MapPin className="w-4 h-4 text-[#F97316] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                    {t('Domisili', 'Domicile')}
                  </dt>
                  <dd className="text-sm font-semibold text-[#0B1D39] dark:text-white mt-0.5">
                    {t(personalDetails.domicile, 'Bekasi, West Java')}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
                <Phone className="w-4 h-4 text-[#F97316] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                    {t('Telepon', 'Phone')}
                  </dt>
                  <dd className="text-sm font-semibold text-[#0B1D39] dark:text-white mt-0.5">
                    <a
                      href={personalDetails.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#F97316] transition-colors"
                    >
                      {personalDetails.whatsapp}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
                <GraduationCap className="w-4 h-4 text-[#F97316] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                    {t('Pendidikan', 'Education')}
                  </dt>
                  <dd className="text-sm font-semibold text-[#0B1D39] dark:text-white mt-0.5">
                    {t(
                      personalDetails.educationLevel,
                      'SMKN 6 Kota Bekasi (Software Engineering, 2024–2027)'
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
                <Mail className="w-4 h-4 text-[#F97316] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                    Email
                  </dt>
                  <dd className="text-sm font-semibold text-[#0B1D39] dark:text-white mt-0.5 break-all">
                    <a
                      href={`mailto:${personalDetails.email}`}
                      className="hover:text-[#F97316] transition-colors"
                    >
                      {personalDetails.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
                <BadgeCheck className="w-4 h-4 text-[#F97316] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                    Status
                  </dt>
                  <dd className="text-sm font-semibold text-[#0B1D39] dark:text-white mt-0.5">
                    {statusText}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Education History */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 pb-3.5 mb-5 border-b border-slate-200 dark:border-slate-800">
              <span aria-hidden="true" className="w-1 h-5 bg-[#F97316] rounded-full" />
              <h3 className="text-base font-bold text-[#0B1D39] dark:text-white">
                {t('Riwayat Pendidikan', 'Education History')}
              </h3>
            </div>

            <div className="space-y-3">
              {education.map((edu, index) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:border-[#F97316]/35 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 ${
                        index === 0
                          ? 'bg-[#F97316] ring-4 ring-[#F97316]/15'
                          : 'bg-slate-300 dark:bg-slate-600'
                      }`}
                    />
                    <div>
                      <p className="font-bold text-sm text-[#0B1D39] dark:text-white">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-text-secondary mt-0.5">
                        {edu.id === 'edu-smk'
                          ? t(edu.major, 'Software Engineering (RPL)')
                          : edu.major}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#0B1D39] dark:text-slate-200 shrink-0 self-start sm:self-center">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Clean 2-row opposite-direction editorial marquee */}
      <motion.div
        aria-hidden="true"
        style={{ x: marqueeShift }}
        className="mt-16 overflow-hidden select-none pointer-events-none border-y border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/40 py-5 space-y-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="flex w-max animate-infinite-scroll-reverse text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[#0B1D39]/20 dark:text-white/20 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              {Array.from({ length: 4 }).map((_, idx) => (
                <span key={idx} className="inline-flex items-center gap-8">
                  <span>{topWatermark.trim()}</span>
                  <span className="text-[#F97316]/60 text-lg sm:text-2xl">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="flex w-max animate-infinite-scroll text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[#0B1D39]/12 dark:text-white/12 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              {Array.from({ length: 4 }).map((_, idx) => (
                <span key={idx} className="inline-flex items-center gap-8">
                  <span>{bottomWatermark.trim()}</span>
                  <span className="text-[#F97316]/45 text-lg sm:text-2xl">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
