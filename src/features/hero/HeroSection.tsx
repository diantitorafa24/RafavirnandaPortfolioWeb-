import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { useMagnetic } from '@/hooks/useMagnetic';
import { profileData } from '@/data/profileData';
import { projectsData } from '@/data/projectsData';
import { techStackData } from '@/data/techStackData';
import { HeroHeadline } from './HeroHeadline';
import { HeroActions } from './HeroActions';
import { HeroPortrait } from './HeroPortrait';
import { HeroSummaryCards } from './HeroSummaryCards';
import { RoleTypewriter } from './RoleTypewriter';
import { NetworkCanvas } from './NetworkCanvas';

const HERO_BIO_EN =
  '12th-grade Software Engineering student (SMKN 6 Kota Bekasi) with real industry experience in the Network Operations Center (NOC) division at PT Digital Inovasi Solusi Asia (DISA). Focused on ISP network monitoring, web development, and workflow automation.';

interface HeroSectionProps {
  heroAvatarUrl?: string;
  shortName?: string;
  heroBio?: string;
  cvUrl?: string | null;
  projectsCount?: number;
  skillsCount?: number;
}

export function HeroSection({
  heroAvatarUrl = profileData.heroAvatarUrl,
  shortName = profileData.shortName,
  heroBio = profileData.heroBio,
  cvUrl = null,
  projectsCount = projectsData.length,
  skillsCount = techStackData.length,
}: HeroSectionProps) {
  const { lang, t } = useLanguage();

  /* Batch 3: subtle scroll parallax — portrait & floating cards drift up slower
     than the page while the text column fades slightly. Disabled on reduced-motion. */
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const portraitY = useTransform(scrollY, [0, 600], [0, -60]);
  const portraitOpacity = useTransform(scrollY, [0, 550], [1, 0.25]);
  const textY = useTransform(scrollY, [0, 600], [0, 40]);
  const parallaxStyle = prefersReducedMotion
    ? undefined
    : { y: portraitY, opacity: portraitOpacity };
  const textParallaxStyle = prefersReducedMotion ? undefined : { y: textY };


  /* Batch 4: magnetic primary CTA + staggered word-reveal headline. */
  const magnet = useMagnetic(0.2);

  const displayedBio =
    lang === 'en' && heroBio === profileData.heroBio ? HERO_BIO_EN : heroBio;

  const coreSkills = [
    {
      title: t('Jaringan & NOC', 'Networking & NOC'),
      detail: t(
        'Monitoring & troubleshooting jaringan MikroTik',
        'MikroTik network monitoring & troubleshooting'
      ),
    },
    {
      title: t('Pengembangan Web', 'Web Development'),
      detail: t('Pengembangan web & manajemen database', 'Web development & database management'),
    },
    {
      title: t('Automasi Workflow', 'Workflow Automation'),
      detail: t('Integrasi n8n & Telegram Bot API', 'n8n & Telegram Bot API integration'),
    },
  ];

  return (
    <section
      id="home"
      className="relative w-full max-w-7xl mx-auto cursor-default grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center px-6 md:px-12 pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden"
    >
      {/* Interactive network-topology backdrop (decorative) */}
      <NetworkCanvas className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70 dark:opacity-90" />
      {/* Left column */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', x: -40, scale: 0.95 }}
        animate={{ opacity: 1, filter: 'blur(0px)', x: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={textParallaxStyle}
      >
        <div className="flex flex-col gap-2">
        <HeroHeadline shortName={shortName} />

          <RoleTypewriter roles={profileData.roles} />

          <div className="max-w-xl mt-4">
            <p className="text-text-secondary text-base md:text-lg leading-relaxed font-medium">
              {displayedBio}
            </p>
          </div>

        <HeroActions magnet={magnet} cvUrl={cvUrl} />
      </div>
    </motion.div>

      {/* Right column: HUD portrait with dashed orbit rings, tilted </> badge & floating cards */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', x: 40, scale: 0.95 }}
        animate={{ opacity: 1, filter: 'blur(0px)', x: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={parallaxStyle}
        className="relative flex flex-col items-center justify-center mt-4 md:mt-0"
      >
        <HeroPortrait
          heroAvatarUrl={heroAvatarUrl}
          projectsCount={projectsCount}
          skillsCount={skillsCount}
          coreSkills={coreSkills}
        />

        <HeroSummaryCards coreSkills={coreSkills} />
      </motion.div>
    </section>
  );
}
