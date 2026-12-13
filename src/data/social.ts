export type SocialPlatform = 'github' | 'linkedin' | 'instagram' | 'email';

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  href: string;
  handle: string;
  /** Set to false once you replace the placeholder URL / address below. */
  isPlaceholder: boolean;
}

export const PERSONAL_INFO = {
  name: 'Sunny Shekhar',
  monogram: 'SS',
  heroLabel: 'COMPUTER SCIENCE ENGINEERING STUDENT',
  heroHeading: "Hi, I'm Sunny Shekhar.",
  heroSupporting:
    'I build digital experiences and explore the technology shaping tomorrow.',
  heroDescription:
    'Computer Science student passionate about software development, AI, and building things that matter.',
  profession: 'Aspiring Software Developer | Computer Science Engineering Student',
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'LNCT Group of Colleges',
    location: 'Bhopal, Madhya Pradesh, India',
  },
  philosophy: 'Stay curious. Keep building. Never stop learning.',
  /** Place your real photograph at public/images/profile.jpg */
  profileImage: 'images/profile.jpg',
  /** Place your resume PDF at public/resume.pdf */
  resumePath: 'resume.pdf',
} as const;

/**
 * Update your real social profile URLs, GitHub username, and email address here.
 * All links across Hero, Navigation, and Contact read directly from this configuration.
 */
export const SOCIAL_CONFIG = {
  githubUsername: 'TechShekharr',
  githubUrl: 'https://github.com/TechShekharr',
  linkedinUrl: 'https://www.linkedin.com/in/sunnyshekharq61',
  instagramUsername: 'its_vatsa_09',
  instagramUrl: 'https://www.instagram.com/its_vatsa_09/',
  email: 'techshkhr@gmail.com',
} as const;

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: SOCIAL_CONFIG.githubUrl,
    handle: SOCIAL_CONFIG.githubUsername
      ? `@${SOCIAL_CONFIG.githubUsername}`
      : 'Add GitHub URL in src/data/social.ts',
    isPlaceholder: SOCIAL_CONFIG.githubUrl.includes('your-github-username'),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: SOCIAL_CONFIG.linkedinUrl,
    handle: '/in/sunnyshekharq61',
    isPlaceholder: SOCIAL_CONFIG.linkedinUrl.includes('your-linkedin-profile'),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: SOCIAL_CONFIG.instagramUrl,
    handle: `@${SOCIAL_CONFIG.instagramUsername}`,
    isPlaceholder: false,
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${SOCIAL_CONFIG.email}`,
    handle: SOCIAL_CONFIG.email,
    isPlaceholder: SOCIAL_CONFIG.email.endsWith('@example.com'),
  },
];

export function resolvePublicAsset(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
