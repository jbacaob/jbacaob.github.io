// Global site data. Change your name, contact details and links here.

export const SITE_TITLE = 'Jafet Baca';
export const SITE_DESCRIPTION = 'Academic Website of Jafet Baca';
export const SITE_ROLE = 'Ph.D. Candidate in Economics';
export const SITE_AFFILIATION = 'Emory University';

export const CV_PDF = '/assets/pdf/CV.pdf';

export const CONTACT = {
  organization: 'Department of Economics',
  addressLines: ['Emory University'],
  emails: ['jbaca.ob@gmail.com'],
};

export type SocialIcon = 'website' | 'scholar' | 'email' | 'github' | 'linkedin' | 'twitter';

export const SOCIAL_LINKS: ReadonlyArray<{ label: string; href: string; icon: SocialIcon }> = [
  { label: 'GitHub', href: 'https://github.com/jbacaob', icon: 'github' },
  { label: 'Email', href: 'mailto:jbaca.ob@gmail.com', icon: 'email' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jbacaob', icon: 'linkedin' },
  { label: 'X', href: 'https://twitter.com/jbacaob', icon: 'twitter' },
];

export const FOOTER_CREDIT = {
  designerName: 'Shravan Goswami',
  designerUrl: 'https://shravangoswami.com',
  sourceLabel: 'Astro Scholar',
  sourceUrl: 'https://github.com/shravanngoswamii/astro-scholar',
};

// Umami analytics: off unless PUBLIC_UMAMI_WEBSITE_ID is set.
export const UMAMI_SRC = import.meta.env.PUBLIC_UMAMI_SRC ?? 'https://cloud.umami.is/script.js';
export const UMAMI_WEBSITE_ID = import.meta.env.PUBLIC_UMAMI_WEBSITE_ID ?? '';

// Google Analytics: only counts visits to jbacaob.com, never local previews.
export const GA_ID = 'G-9NXCFTY2RC';
