export interface NavItem {
  label: string
  href: `#${string}`
}

export interface SkillGroup {
  label: string
  items: string[]
}

export type ProjectRole = 'Design' | 'Animação' | 'Front-end' | 'Back-end'

export type SectionTone = 'muted' | 'white'

/**
 * Entrance effect of a section title:
 * - roll: each letter rolls vertically into place (replays on hover)
 * - wipe: a dark band sweeps across to reveal the title
 * - drop: letters bounce in one by one
 */
export type TitleEffect = 'roll' | 'wipe' | 'drop'

export interface ShowcaseItem {
  id: string
  title: string
  caption: string
  url: string
  image?: string
  imageLabel?: string
}

export interface ShowcaseSectionConfig {
  id: string
  title: string
  subtitle: string
  effect: TitleEffect
  tone: SectionTone
  items: ShowcaseItem[]
}

export type SocialNetwork = 'github' | 'linkedin' | 'instagram' | 'behance' | 'figma'

export interface SocialLink {
  network: SocialNetwork
  label: string
  url: string
}
