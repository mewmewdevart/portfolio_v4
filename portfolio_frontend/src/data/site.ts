import type { NavItem, SkillGroup, SocialLink } from '../types'

const DEFAULT_SITE_URL = 'https://portfolio-mewmew-v4.vercel.app'
const envSiteUrl = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SITE_URL : undefined

/** Canonical public origin (without trailing slash). */
export const SITE_URL = (envSiteUrl || DEFAULT_SITE_URL).replace(/\/+$/, '')

/** Global site configuration. */
export const siteConfig = {
  name: 'Larissa Cristina Benedito',
  shortName: 'MewMewDevArt',
  brandName: 'MewMewDevArt',
  role: 'Frontend Software Developer',
  location: 'São Paulo, Brasil',
  email: 'mewmewdevart@gmail.com',
  url: SITE_URL,
  defaultOgImage: '/image_profile.png',
} as const

export const navItems: NavItem[] = [
  { label: 'Web', href: '/#web' },
  { label: 'Design', href: '/#design' },
  { label: 'Sistemas', href: '/#sistemas' },
  { label: 'OSS', href: '/#oss' },
  // { label: 'Blog', href: '/#blog' }, // Pausado temporariamente
]

export const mascotMessages = [
  'Olá! Sou a Larissa, Dev Frontend na F1RST (Santander).',
  'Construo interfaces acessíveis (WCAG) e de alta performance.',
  'React, Angular, TypeScript, Design Systems e IA aplicada!',
  'De Design de Jogos e Pixel Art à arquitetura web escalável.',
] as const

export const profile = {
  bio: [
    'Frontend Software Developer na F1RST (Santander), construindo interfaces web acessíveis (WCAG), rápidas e escaláveis para o Portal do Desenvolvedor (BaaS) com foco em Design Systems e SEO/AEO técnico.',
  ],
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Tecnologias',
    items: ['React', 'Angular', 'TypeScript', 'RxJS', 'Module Federation', 'HTML5/CSS3', 'Tailwind CSS', 'REST/GraphQL'],
  },
  {
    label: 'Qualidade',
    items: ['WCAG / NBR 17225', 'Core Web Vitals', 'SEO/AEO', 'Secure by Design', 'Testes E2E'],
  },
  {
    label: 'Design',
    items: ['Design Systems', 'Figma', 'UX/UI', 'Web Design', 'Motion Design'],
  },
  {
    label: 'Atuação',
    items: ['Engenharia Frontend', 'Arquitetura Web', 'Microfrontends', 'BaaS', 'Marketplaces'],
  },
  {
    label: 'Multiskill',
    items: ['Linguagem C', 'Pixel Art', 'Game Design', 'IA Aplicada', 'Legados (Gravity/Mainframe)'],
  },
]

export const socialLinks: SocialLink[] = [
  { network: 'github', label: 'GitHub', url: 'https://github.com/mewmewdevart' },
  { network: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/mewmewdevart/' },
  { network: 'codepen', label: 'CodePen', url: 'https://codepen.io/mewmewdevart' },
  { network: 'behance', label: 'Behance', url: 'https://www.behance.net/mewmewdevart' },
]
