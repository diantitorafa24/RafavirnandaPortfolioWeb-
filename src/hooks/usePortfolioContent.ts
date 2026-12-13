import { useEffect, useState } from 'react';
import { certificatesData, type CertificateItem } from '@/data/certificatesData';
import { profileData, type ExperienceItem } from '@/data/profileData';
import { projectsData } from '@/data/projectsData';
import { techStackData } from '@/data/techStackData';
import {
  fetchDynamicCertificates,
  fetchDynamicProjects,
  fetchSiteSettings,
} from '@/services/adminService';
import { fetchDynamicExperiences, fetchDynamicSkills } from '@/services/adminContentService';
import type { ProjectItem, TechStackItem } from '@/types/portfolio.types';

interface PortfolioContentState {
  heroAvatarUrl: string;
  aboutAvatarUrl: string;
  shortName: string;
  heroBio: string;
  whoAmI: string;
  myApproach: string;
  statusText: string;
  cvUrl: string | null;
  projects: ProjectItem[];
  certificates: CertificateItem[];
  experiences: ExperienceItem[];
  skills: TechStackItem[];
}

/**
 * Loads optional admin-managed overrides (photos, bio, CV, extra projects, certificates,
 * experiences & skills) from Supabase while preserving instant static fallbacks.
 */
export function usePortfolioContent(): PortfolioContentState {
  const [state, setState] = useState<PortfolioContentState>({
    heroAvatarUrl: profileData.heroAvatarUrl,
    aboutAvatarUrl: profileData.avatarUrl,
    shortName: profileData.shortName,
    heroBio: profileData.heroBio,
    whoAmI: profileData.whoAmI,
    myApproach: profileData.myApproach,
    statusText: profileData.personalDetails.status,
    cvUrl: null,
    projects: projectsData,
    certificates: certificatesData,
    experiences: profileData.experience,
    skills: techStackData,
  });

  useEffect(() => {
    let active = true;

    Promise.all([
      fetchSiteSettings(),
      fetchDynamicProjects(),
      fetchDynamicCertificates(),
      fetchDynamicExperiences(),
      fetchDynamicSkills(),
    ])
      .then(([settings, dynamicProjects, dynamicCerts, dynamicExps, dynamicSkills]) => {
        if (!active) return;
        const mappedExps: ExperienceItem[] = dynamicExps.map((exp) => ({
          ...exp,
          highlights: [],
        }));

        setState({
          heroAvatarUrl: settings?.hero_avatar_url || profileData.heroAvatarUrl,
          aboutAvatarUrl: settings?.about_avatar_url || profileData.avatarUrl,
          shortName: settings?.short_name || profileData.shortName,
          heroBio: settings?.hero_bio || profileData.heroBio,
          whoAmI: settings?.who_am_i || profileData.whoAmI,
          myApproach: settings?.my_approach || profileData.myApproach,
          statusText: settings?.status_text || profileData.personalDetails.status,
          cvUrl: settings?.cv_url || null,
          projects: [...dynamicProjects, ...projectsData],
          certificates: [...dynamicCerts, ...certificatesData],
          experiences: [...mappedExps, ...profileData.experience],
          skills: [...dynamicSkills, ...techStackData],
        });
      })
      .catch(() => {
        // Silently keep static fallbacks if Supabase admin tables are not yet initialized
      });

    return () => {
      active = false;
    };
  }, []);

  return state;
}
