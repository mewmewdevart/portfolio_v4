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
 * - roll:  each letter is doubled and rolls up to the copy (replays on hover)
 * - wipe:  a charcoal band sweeps across and reveals the text
 * - drop:  letters fall in one by one with a bounce
 * - draw:  letters fade in while a hand-drawn line is traced underneath
 */
export type TitleEffect = 'roll' | 'wipe' | 'drop' | 'draw'

/** Card shown in showcase grids (Design, Web Site, OSS, Blog). */
export interface ShowcaseItem {
  id: string
  title: string
  caption: string
  url: string
  /** Image path (e.g. /images/projeto-1.webp). Omit to use the placeholder. */
  image?: string
  /** Accessible alt text for the card image. Defaults to the title when omitted. */
  imageLabel?: string
}

export interface Project extends ShowcaseItem {
  roles: ProjectRole[]
}

export interface ShowcaseSectionConfig {
  id: string
  title: string
  subtitle: string
  effect: TitleEffect
  /** Background band: sections alternate between the two tones */
  tone: SectionTone
  items: ShowcaseItem[]
}

export interface Banner {
  id: string
  label: string
  href: string
}

export type SocialNetwork = 'github' | 'linkedin' | 'instagram' | 'behance' | 'figma'

export interface SocialLink {
  network: SocialNetwork
  label: string
  url: string
}
