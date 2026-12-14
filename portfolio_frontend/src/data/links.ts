import type { SocialNetwork } from '../types'
import { socialLinks } from './site'

/** Glyphs available on the /links page (social networks plus a few extras). */
export type BioLinkIcon = SocialNetwork | 'portfolio' | 'itch' | 'instagram' | 'fiverr' | 'mail'

/**
 * Tile surface, always paired with a text color that reaches AAA (7:1):
 * ink (12.63:1 white text), secondary-soft (7.84:1), accent-soft (7.61:1), panel (12.63:1).
 */
export type BioLinkTone = 'ink' | 'secondary' | 'accent' | 'panel'

export interface BioLink {
  id: string
  label: string
  /** Short context under the label ("what will I find there?"). */
  description: string
  href: string
  icon: BioLinkIcon
  tone: BioLinkTone
  /** Spans both grid columns. */
  wide?: boolean
}

const socialUrl = (network: SocialNetwork) => socialLinks.find((link) => link.network === network)?.url ?? '#'

export const linksProfile = {
  name: 'Larissa Cristina Benedito',
  handle: '@mewmewdevart',
  tagline: 'Programadora e Artista',
} as const

/** Same destinations as the old Linktree, in priority order. */
export const bioLinks: BioLink[] = [
  { id: 'portfolio', label: 'Portfólio (⚠️ Em Construção )', description: 'Código, Design e Open Source', href: '/', icon: 'portfolio', tone: 'panel', wide: true },
  { id: 'linkedin', label: 'LinkedIn', description: 'Networking', href: socialUrl('linkedin'), icon: 'linkedin', tone: 'secondary' },
  { id: 'github', label: 'GitHub', description: 'Repositórios de código', href: socialUrl('github'), icon: 'github', tone: 'panel' },
  { id: 'behance', label: 'Behance', description: 'Design gráfico', href: socialUrl('behance'), icon: 'behance', tone: 'panel' },
  { id: 'codepen', label: 'CodePen', description: 'CSS Art', href: socialUrl('codepen'), icon: 'codepen', tone: 'panel' },
  { id: 'itch', label: 'Itch.io', description: 'Jogos', href: 'https://mewmewdevart.itch.io/', icon: 'itch', tone: 'panel' },
  { id: 'instagram', label: 'Instagram', description: 'Arte e hobbies', href: 'https://www.instagram.com/mewmewdevart/', icon: 'instagram', tone: 'panel' },
  // { id: 'fiverr', label: 'Fiverr', description: 'Encomendas', href: 'https://www.fiverr.com/mewmewdevart', icon: 'fiverr', tone: 'panel' },
  // { id: 'email', label: 'E-mail', description: 'Fale comigo', href: `mailto:${siteConfig.email}`, icon: 'mail', tone: 'panel', wide: true },
]
