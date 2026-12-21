export const ROUTES = {
  home: '/',
  about: '/about',
  education: '/education',
  skills: '/skills',
  projects: '/projects',
  achievements: '/achievements',
  experience: '/experience',
  certifications: '/certifications',
  research: '/research',
  contact: '/contact',
  resume: '/resume',
} as const;

export function scrollToTopInstant(): void {
  if (typeof window === 'undefined') return;
  window.scrollTo({top: 0, left: 0, behavior: 'auto'});
}
