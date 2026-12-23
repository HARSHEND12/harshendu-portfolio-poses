export type PoseName = 'wave' | 'present' | 'think' | 'open';

/** Pose and one-off remark for each section, keyed by the section's heading id (aria-labelledby). */
export const SECTION_POSES: Record<string, { pose: PoseName; line?: string }> = {
  'hero-title': { pose: 'wave' },
  'story-title': { pose: 'think', line: 'So, here is how I got here.' },
  'work-title': { pose: 'present', line: 'Have a look at these.' },
  'skills-title': { pose: 'open', line: 'My toolbox.' },
  'hello-title': { pose: 'wave', line: 'Let us talk!' },
  'about-title': { pose: 'open' },
  'exp-title': { pose: 'present', line: 'Where I have worked.' },
  'edu-title': { pose: 'think', line: 'Where I studied.' },
  'about-cta': { pose: 'wave' },
  'contact-title': { pose: 'present', line: 'Pick whichever suits you.' },
  'work-cta': { pose: 'open' },
  'project-title': { pose: 'present' },
  'problem-title': { pose: 'think' },
  'next-title': { pose: 'present' },
  'nf-title': { pose: 'think', line: 'Hmm. Nothing here.' },
};

export const poseForPath = (path: string): PoseName =>
  path.startsWith('/work') ? 'present' : path.startsWith('/about') ? 'think' : path.startsWith('/contact') ? 'open' : 'wave';
