import { profile } from './profile';

export const contactIntro = {
  windowTitle: 'avani@portfolio: ~/contact',
  command: './say-hello',
  title: "Let's connect.",
  body: 'Looking for an AI engineering role, and happy to chat about the work, the move, or anything in between.',
};

/** Cards in the contact panel. `icon` maps to a component in components/icons. */
export const contactLinks = [
  {
    label: 'email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: 'mail',
    strokeWidth: 1.6,
  },
  {
    label: 'linkedin',
    value: profile.linkedin.handle,
    href: profile.linkedin.url,
    icon: 'linkedin',
    strokeWidth: 1.6,
    external: true,
  },
  {
    label: 'github',
    value: profile.github.handle,
    href: profile.github.url,
    icon: 'github',
    strokeWidth: 1.7,
    external: true,
  },
];
