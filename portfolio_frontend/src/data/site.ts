import type { NavItem, SkillGroup, SocialLink } from '../types'

/** Global site configuration. */
export const siteConfig = {
  name: 'Larissa Cristina Benedito',
  shortName: 'MewMewDevArt',
  role: 'Frontend Software Developer',
  location: 'São Paulo, Brasil',
  email: 'mewmewdevart@gmail.com',
  url: 'https://github.com/mewmewdevart',
} as const

export const navItems: NavItem[] = [
  { label: 'Web', href: '#web' },
  { label: 'Design', href: '#design' },
  { label: 'OSS', href: '#oss' },
  { label: 'Blog', href: '#blog' },
]

export const mascotMessages = [
  'Oi! Sou a Larissa — Frontend Software Developer na F1RST (Santander).',
  'Código limpo, acessibilidade (WCAG) e Core Web Vitals na prática.',
  'React, Angular, TypeScript, Design Systems e IA no fluxo de dev.',
  'Do design de jogos e web design à arquitetura de grandes plataformas.',
] as const

export const profile = {
  bio: [
    'Frontend Software Developer na F1RST (Santander), atuando no Portal do Desenvolvedor (BaaS) com foco em arquitetura, performance, SEO técnico, segurança e UX.',
    'Com base em Engenharia de Software (42), Web Design (FIAP) e Design de Jogos, uno React, Angular, TypeScript, acessibilidade (WCAG) e IA aplicada para criar soluções inclusivas e escaláveis.',
  ],
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    items: ['React', 'Angular', 'TypeScript', 'JavaScript (ES6+)', 'RxJS', 'Module Federation', 'HTML5', 'CSS3 / SCSS', 'Tailwind CSS'],
  },
  {
    label: 'Qualidade',
    items: ['Acessibilidade (WCAG / NBR 17225)', 'Core Web Vitals', 'SEO & AEO Técnico', 'Secure by Design', 'Testes E2E (Cypress)', 'Pixel Perfect'],
  },
  {
    label: 'Design',
    items: ['Design Systems', 'Figma', 'UX / UI', 'Web Design', 'Design de Jogos', 'Pixel Art'],
  },
  {
    label: 'Atuação',
    items: ['APIs REST & GraphQL', 'Microfrontends', 'Portais BaaS', 'Marketplaces', 'IA na Engenharia'],
  },
]

export const socialLinks: SocialLink[] = [
  { network: 'github', label: 'GitHub', url: 'https://github.com/mewmewdevart' },
  { network: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/mewmewdevart/' },
  { network: 'codepen', label: 'CodePen', url: 'https://codepen.io/mewmewdevart' },
  { network: 'behance', label: 'Behance', url: 'https://www.behance.net/mewmewdevart' },
]
