import type { NavItem, SkillGroup, SocialLink } from '../types'

/** Global site configuration. */
export const siteConfig = {
  name: 'Larissa Cristina Benedito',
  shortName: '@MewMewDevArt',
  role: 'Frontend Software Developer',
  location: 'São Paulo, Brasil',
  email: 'mewmewdevart@gmail.com',
  url: 'https://github.com/mewmewdevart',
} as const

export const navItems: NavItem[] = [
  { label: 'Web', href: '#web' },
  { label: 'Design', href: '#design' },
  { label: 'Sistemas', href: '#sistemas' },
  { label: 'OSS', href: '#oss' },
  // { label: 'Blog', href: '#blog' }, // Pausado temporariamente
]

export const mascotMessages = [
  'Olá! Sou a Larissa, Dev Frontend na F1RST (Santander).',
  'Construo interfaces acessíveis (WCAG) e de alta performance.',
  'React, Angular, TypeScript, Design Systems e IA aplicada!',
  'De Design de Jogos e Pixel Art à arquitetura web escalável.',
] as const

export const profile = {
  bio: [
    'Frontend Software Developer na F1RST (Santander), contribuindo para o Portal do Desenvolvedor (BaaS) com foco em arquitetura, performance, SEO técnico, segurança e UX.',
    // 'Experiência com React, Angular, TypeScript, Design Systems, APIs REST e aplicação de Inteligência Artificial para acelerar entregas, automatizar processos e apoiar análises técnicas.',
    // 'Atuação guiada por Secure by Design, acessibilidade digital (WCAG / ABNT NBR 17225), Core Web Vitals e padronização de interfaces.',
    // 'Com formação em Design de Jogos, Engenharia de Software (42) e Web Design (FIAP), combino UX, criatividade e engenharia para gerar impacto real.',
  ],
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Tecnologias',
    items: ['React', 'Angular', 'TypeScript', 'JavaScript', 'RxJS', 'Module Federation', 'HTML5', 'CSS3/SCSS', 'Tailwind CSS', 'Linguagem C'],
  },
  {
    label: 'Qualidade',
    items: ['WCAG', 'NBR 17225', 'Core Web Vitals', 'SEO/AEO', 'Secure by Design', 'Testes E2E', 'IA Aplicada a engenharia'],
  },
  {
    label: 'Design',
    items: ['Design Systems', 'Figma', 'UX/UI', 'Web Design', 'Pixel Art', 'Game Design', 'Motion Design'],
  },
  {
    label: 'Atuação',
    items: ['Engenharia Frontend', 'Arquitetura Web', 'Microfrontends', 'BaaS', 'Marketplaces', 'APIs REST/GraphQL', 'Modernização de Sistemas Legados (Gravity/Mainframe)'],
  },
]

export const socialLinks: SocialLink[] = [
  { network: 'github', label: 'GitHub', url: 'https://github.com/mewmewdevart' },
  { network: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/mewmewdevart/' },
  { network: 'codepen', label: 'CodePen', url: 'https://codepen.io/mewmewdevart' },
  { network: 'behance', label: 'Behance', url: 'https://www.behance.net/mewmewdevart' },
]
