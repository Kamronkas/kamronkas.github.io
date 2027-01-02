import { yearsOfExperience, type IconLink } from '@terrazzo/portfolio'
import { LINKS, SITE } from '../config.ts'
import { ROLES } from './work.ts'

export const IDENTITY = {
  eyebrow: 'Computer Science Student in New York',
  name: SITE.title,
  statement:
    'Currently exploring all corners of Computer Science, well rounded in multipe areas.',
  primary: { label: 'My Experience', href: '/work/' },
  secondary: { label: 'About me', href: '/about/' },
  location: { label: 'Based in Staten Island, New York', href: '/about/#place' },
  meta: [
    { label: 'Experience', value: `${yearsOfExperience(ROLES)} years` },
    { label: 'Focus', value: 'Student' },
    { label: 'Based', value: 'Staten Island, NY' },
  ],
}

export const NOW = {
  role: 'Computer Science Major',
  building:
    'Developing my skills.',
  exploring: ['Networking', 'Cybersecurity', 'Data Science & Analytics','Software Testing & Development'],
  updated: 'January 2027',
}

export const FEATURED = {
  name: 'Ford Price Predictor',
  description:
    'A small habit tracker that works offline and syncs when you are back online. No account, no tracking.',
  tags: ['Local-first', 'PWA', 'IndexedDB', 'Open source'],
  caption: 'Side project, open source',
  href: 'https://example.com',
  external: true,
}

export const BUILDING = {
  status: 'Exploring',
  title: 'Selfhosting',
  summary:
    '*Need selfhosting summart*',
  tags: ['Docker Containers', 'Yaml', '*another 1*', 'Accessibility'],
  href: '/experiments/',
}

export const SELECTED_WORK = {
  title: 'Selected work',
  themes: [
    { label: 'Design Systems', icon: 'layers' },
    { label: 'Python', icon: 'network' },
    { label: 'Selenium', icon: 'chart' },
    { label: 'Docker', icon: 'terminal' },
  ] as const,
  href: '/work/',
  action: 'View My Skills',
}

/** Names match brand icons in packages/ui/brands.ts; others get a monogram. */
export const STACK = [
  { name: 'TypeScript', useCases: ['Product apps', 'Typed APIs', 'Tooling'] },
  { name: 'React', useCases: ['Interfaces', 'Design systems'] },
  { name: 'Node.js', useCases: ['APIs', 'Build scripts', 'Automation'] },
  { name: 'Python', useCases: ['Data work', 'Scripts'] },
  { name: 'PostgreSQL', useCases: ['Product data', 'Analytics'] },
  { name: 'Docker', useCases: ['Local dev', 'Deploys'] },
  { name: 'Figma', useCases: ['Design', 'Prototypes', 'Handoff'] },
  { name: 'Astro', useCases: ['Content sites', 'Docs', 'This site'] },
]

export const TOOLS = {
  title: 'Current rotation',
  description: 'Software that get me through my day to day.',
  tools: ['VSCode', 'Obsidian', 'Notion', 'Spotify'],
}

export const LIFE = {
  title: 'Life away from the keyboard',
  interests: [
    {
      label: 'Gym',
      href: LINKS.Hevy,
      external: true,
      icon: 'camera',
    },
    { label: 'Music', href: LINKS.Spotify, external: true, icon: 'compass' },
    { label: 'Reels', href: LINKS.instagram, external: true, icon: 'triangle' },
    { label: 'Open Source', href: LINKS.github, external: true, icon: 'spark' },
  ] satisfies IconLink[],
  caption: 'The gym and my headphones are top priority when I am away from the keyboard.',
}

export const CONTACT = {
  href: LINKS.email,
  heading: 'Have an interesting problem?',
  subheading: "Let's build something.",
  action: 'Get in touch',
}
