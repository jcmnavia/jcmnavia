export const profile = {
  name: 'Juan Camilo Marín Navia',
  shortName: 'Juan Camilo Marín',
  title: 'Senior Full Stack Engineer',
  summary:
    'Senior full stack engineer. Co-founder engineer at Ciarem AI and engineer at Treble.ai. 8+ years shipping React, Node and Python products, now built and run with AI systems.',
  location: 'Medellín, Colombia. Remote.',
  city: 'Medellín',
  timeZone: 'America/Bogota',
  utcOffset: 'UTC-5',
  siteUrl: 'https://www.jcmn.dev',
  cvPath: '/files/Juan-Camilo-Marin-Navia-Resume.pdf',
  email: 'jcmnavia@gmail.com',
  phones: [
    {label: '+57 (300) 345-3662', href: 'tel:+573003453662'},
    {label: '+1 (754) 248-8834', href: 'tel:+17542488834'},
  ],
  socials: [
    {name: 'GitHub', href: 'https://github.com/jcmnavia', icon: 'github'},
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/juan-camilo-marin-navia/',
      icon: 'linkedin',
    },
    {name: 'GitLab', href: 'https://gitlab.com/jcmnavia', icon: 'gitlab'},
    {name: 'X', href: 'https://twitter.com/jcmn99', icon: 'x'},
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/jcmnavia',
      icon: 'instagram',
    },
  ],
  languages: [
    {name: 'Spanish', level: 'Native'},
    {name: 'English', level: 'C1, advanced'},
  ],
} as const;

export type Profile = typeof profile;
