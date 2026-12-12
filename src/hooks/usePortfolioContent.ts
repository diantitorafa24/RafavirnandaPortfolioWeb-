import { useEffect, useState } from 'react';
import { certificatesData, type CertificateItem } from '@/data/certificatesData';
import { profileData } from '@/data/profileData';
import { projectsData } from '@/data/projectsData';
import {
  fetchDynamicCertificates,
  fetchDynamicProjects,
  fetchSiteSettings,
} from '@/services/adminService';
import type { ProjectItem } from '@/types/portfolio.types';

interface PortfolioContentState {
  heroAvatarUrl: string;
  aboutAvatarUrl: string;
  projects: ProjectItem[];
  certificates: CertificateItem[];
}

/**
 * Loads optional admin-managed overrides (hero/about photos, extra projects & certificates)
 * from Supabase while preserving instant static fallbacks.
 */
export function usePortfolioContent(): PortfolioContentState {
  const [state, setState] = useState<PortfolioContentState>({
    heroAvatarUrl: profileData.heroAvatarUrl,
    aboutAvatarUrl: profileData.avatarUrl,
    projects: projectsData,
    certificates: certificatesData,
  });

  useEffect(() => {
    let active = true;

    Promise.all([
      fetchSiteSettings(),
      fetchDynamicProjects(),
      fetchDynamicCertificates(),
    ])
      .then(([settings, dynamicProjects, dynamicCerts]) => {
        if (!active) return;
        setState({
          heroAvatarUrl: settings?.hero_avatar_url || profileData.heroAvatarUrl,
          aboutAvatarUrl: settings?.about_avatar_url || profileData.avatarUrl,
          projects: [...dynamicProjects, ...projectsData],
          certificates: [...dynamicCerts, ...certificatesData],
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
