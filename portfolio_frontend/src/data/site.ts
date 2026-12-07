import type { Banner, NavItem, SkillGroup, SocialLink } from '../types'

/** Global site configuration. Replace the placeholders with real data. */
export const siteConfig = {
  name: 'Seu Nome',
  shortName: 'seunome',
  role: 'Desenvolvedor(a) Front-end & Motion Designer',
  location: 'Brasil',
  email: 'contato@exemplo.com.br',
  url: 'https://www.exemplo.com.br',
} as const

export const navItems: NavItem[] = [
  { label: 'Design', href: '#design' },
  { label: 'Web', href: '#web' },
  { label: 'OSS', href: '#oss' },
  { label: 'Blog', href: '#blog' },
]

export const mascotMessages = ['Olá! Lorem ipsum dolor sit amet.', 'Consectetur adipiscing elit!', 'Sed do eiusmod tempor.'] as const

export const profile = {
  bio: [
    'Olá, muito prazer!',
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    'Ut enim ad minim veniam, quis nostrud exercitation.',
  ],
}

export const skillGroups: SkillGroup[] = [
  { label: 'Tecnologias', items: ['Lorem', 'Ipsum', 'Dolor', 'Sit amet', 'Consectetur', 'Adipiscing', 'Elit'] },
  { label: 'Ferramentas', items: ['Lorem', 'Ipsum', 'Dolor'] },
  { label: 'Áreas', items: ['Lorem ipsum', 'Dolor sit', 'Amet consectetur', 'Adipiscing elit', 'Sed do'] },
  { label: 'Gosto de', items: ['Lorem', 'Ipsum', 'Dolor', 'Sit', 'Amet', 'Elit'] },
]

export const banners: Banner[] = [
  { id: 'banner-1', label: 'Lorem ipsum', href: '#design' },
  { id: 'banner-2', label: 'Dolor sit', href: '#web' },
  { id: 'banner-3', label: 'Amet elit', href: '#blog' },
  { id: 'banner-4', label: 'Sed tempor', href: '#oss' },
]

export const socialLinks: SocialLink[] = [
  { network: 'figma', label: 'Figma', url: 'https://www.figma.com/' },
  { network: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
  { network: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/' },
  { network: 'github', label: 'GitHub', url: 'https://github.com/' },
  { network: 'behance', label: 'Behance', url: 'https://www.behance.net/' },
]
