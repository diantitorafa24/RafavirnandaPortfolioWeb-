import type { CertificateItem } from './certificatesData';
import type { ExperienceItem } from './profileData';
import type { ProjectItem } from '@/types/portfolio.types';

const EXPERIENCE_EN: Record<string, Partial<ExperienceItem>> = {
  'exp-noc-emp': {
    period: 'October 2026 – Present',
    summary:
      'Recruited directly by PT DISA after completing the internship program to maintain ISP customer network stability, monitor traffic anomalies via MikroTik Winbox, coordinate incident tickets with field technicians, and recap active customer ODP data.',
  },
  'exp-noc-pkl': {
    role: 'Network Operations Center (NOC) Intern',
    period: 'July – September 2026',
    summary:
      'Completed an industry internship in the NOC division focusing on ODP-based customer connection monitoring, ONT modem checks, ISP network topology (router, switch, ODP, ONT), as well as UTP LAN cabling, RJ45 crimping, and basic Fiber Optic splicing.',
    skills: ['UTP & RJ45', 'Fiber Optic', 'ISP Topology', 'Winbox', 'ONT Modem'],
  },
  'exp-crm-prestisa': {
    period: 'March – July 2026',
    summary:
      'Managed customer relationships and business communications at PT. Prestisa, including handling client inquiries, order follow-ups and after-sales support, internal team coordination, and maintaining customer interaction records to support client satisfaction and retention.',
  },
};

const PROJECTS_EN: Record<string, Partial<ProjectItem>> = {
  'cika-assistant': {
    shortDescription:
      'Telegram bot integrated with n8n to automate learning modules connected to a MySQL database.',
    fullDescription:
      'A Telegram chat assistant built with n8n workflow automation and a MySQL database to manage and distribute learning modules automatically.',
    features: [
      'Telegram Bot API integration with n8n workflows',
      'Learning module storage and queries in MySQL',
      'Automated response flows for user material requests',
    ],
  },
  'personal-portfolio-web': {
    shortDescription:
      'Responsive portfolio website built with a modern web stack alongside Laravel, Blade, Bootstrap 5, and MySQL.',
    fullDescription:
      'A personal portfolio web project showcasing profile details, NOC work/internship history, project showcase, contact form, and real-time guestbook.',
    features: [
      'Responsive layout for mobile and desktop devices',
      'Integrated contact form and real-time visitor comments',
      'Modular and maintainable codebase structure',
    ],
  },
  'disacloud-website': {
    shortDescription:
      'ISP service website prototype featuring a clean, informative soft blue & coral visual identity.',
    fullDescription:
      'Prototype web interface design for an internet service provider (ISP), focusing on clear service package presentation and modern visual identity.',
    features: [
      'Consistent soft blue & coral visual identity',
      'Structured ISP service information and contact pages',
      'Responsive design tailored for prospective customers',
    ],
  },
  'n8n-workflow-automation': {
    shortDescription:
      'Telegram Bot automation directly integrated with Google Sheets and Google Calendar.',
    fullDescription:
      'Workflow automation system using n8n to connect Telegram Bot commands with automated spreadsheet logging and calendar scheduling.',
    features: [
      'Automated data synchronization to Google Sheets',
      'Event creation and reminders via Google Calendar',
      'Instant triggers powered by Telegram Bot API',
    ],
  },
};

const CERTIFICATES_EN: Record<string, Partial<CertificateItem>> = {
  'idn-mikrotik-dasar': {
    title: 'Mikrotik Fundamentals',
    issueDate: 'September 30, 2026',
    description:
      'Certificate of completion for finishing all materials, quizzes, assignments, and hands-on labs in the Mikrotik Fundamentals course (ID-Networkers / learn.idn.id).',
  },
  'idn-cisco-dasar': {
    title: 'Cisco Fundamentals',
    issueDate: 'September 30, 2026',
    description:
      'Certificate of completion for finishing all materials, quizzes, assignments, and hands-on labs in the Cisco Fundamentals course (ID-Networkers / learn.idn.id).',
  },
};

export function localizeExperience(item: ExperienceItem, lang: 'id' | 'en'): ExperienceItem {
  if (lang !== 'en') return item;
  const patch =
    EXPERIENCE_EN[item.id] ??
    (item.replacedStaticId ? EXPERIENCE_EN[item.replacedStaticId] : undefined);
  return patch ? { ...item, ...patch } : item;
}

export function localizeProject(item: ProjectItem, lang: 'id' | 'en'): ProjectItem {
  if (lang !== 'en') return item;
  const patch =
    PROJECTS_EN[item.id] ??
    (item.replacedStaticId ? PROJECTS_EN[item.replacedStaticId] : undefined);
  return patch ? { ...item, ...patch } : item;
}

export function localizeCertificate(item: CertificateItem, lang: 'id' | 'en'): CertificateItem {
  if (lang !== 'en') return item;
  const patch =
    CERTIFICATES_EN[item.id] ??
    (item.replacedStaticId ? CERTIFICATES_EN[item.replacedStaticId] : undefined);
  return patch ? { ...item, ...patch } : item;
}
