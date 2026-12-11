import type { ReactNode } from 'react'
import { getProjectHref, handleSpaLinkClick } from '../../hooks/useProjectRoute'
import type { ProjectKind } from '../../types'
import { ExternalIcon, ExternalLink } from './ExternalLink'
import { PlaceholderImage } from './PlaceholderImage'

interface ShowcaseCardProps {
  id: string
  title: string
  /** Optional format/type eyebrow shown above the project title */
  format?: string
  externalUrl?: string
  imageLabel?: string
  image?: string
  /** Category badge displayed beside the card's tech/skills badges */
  badge?: ProjectKind
  /** Optional highlight badge (e.g. award winner) */
  awardBadge?: string
  /** Focused stack tags rendered as subtle badges */
  skills?: string[]
  /** Fallback text line under the title when skills are omitted */
  meta?: ReactNode
}

const MAX_BADGE_BUDGET = 42
const BADGE_OVERHEAD = 4

function selectCardSkills(skills: string[] | undefined, badge?: ProjectKind, awardBadge?: string): string[] {
  if (!skills || skills.length === 0) return []
  let used = (badge ? badge.length + BADGE_OVERHEAD : 0) + (awardBadge ? awardBadge.length + BADGE_OVERHEAD : 0)
  const maxSkills = awardBadge ? 1 : 2
  const selected: string[] = []

  for (const skill of skills) {
    if (selected.length >= maxSkills) break
    const cost = skill.length + BADGE_OVERHEAD
    if (used + cost <= MAX_BADGE_BUDGET || (selected.length === 0 && used + cost <= 44)) {
      selected.push(skill)
      used += cost
    } else {
      break
    }
  }

  return selected
}

const BADGE_VARIANT_CLASSES: Record<ProjectKind, string> = {
  Trabalho: 'bg-ink text-white',
  Desafio: 'bg-bubble text-ink',
  Comunidade: 'bg-accent-soft text-accent-ink',
  Estudo: 'border border-line bg-page text-ink-soft',
}

/**
 * Showcase card with a clean 1.9:1 banner on top and an editorial caption strip below (max 3 lines).
 * Clicking the card opens the internal project page; the external icon opens the live/hosted URL in a new tab.
 */
export function ShowcaseCard({ id, title, format, externalUrl, imageLabel = title, image, badge, awardBadge, skills, meta }: ShowcaseCardProps) {
  const visibleSkills = selectCardSkills(skills, badge, awardBadge)
  const hasSkills = visibleSkills.length > 0

  return (
    <article className="group relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-tile border border-line/70 bg-panel shadow-[0_1px_4px_rgb(0_0_0/0.06)] transition-shadow duration-200 hover:shadow-[0_4px_14px_rgb(0_0_0/0.09)]">
      <div className="relative aspect-[1200/630] w-full shrink-0 overflow-hidden bg-placeholder">
        <PlaceholderImage src={image} label={imageLabel} loading="lazy" className="size-full object-top" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/[0.06] transition-opacity duration-200 group-hover:opacity-0" />
      </div>

      {/* Link principal cobrindo todo o card */}
      <a href={getProjectHref(id)} onClick={handleSpaLinkClick} aria-label={`Ver detalhes de ${title}`} className="absolute inset-0 z-10 rounded-tile" />

      <div className="pointer-events-none relative z-20 flex flex-1 min-w-0 items-center justify-between gap-3 border-t border-line/70 bg-panel px-4 py-3.5 text-ink">
        <div className="min-w-0 flex-1">
          {format && (
            <p className="truncate text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">{format}</p>
          )}
          <h3 className="mt-0.5 truncate text-[15px] leading-snug font-bold text-ink">{title}</h3>
          <div className="mt-2 flex flex-nowrap items-center gap-1.5 overflow-hidden">
            {badge && (
              <span className={`inline-flex shrink-0 items-center rounded-[6px] px-2 py-0.5 text-xs font-bold tracking-[0.02em] ${BADGE_VARIANT_CLASSES[badge]}`}>
                {badge}
              </span>
            )}
            {awardBadge && (
              <span className="inline-flex shrink-0 items-center rounded-[6px] bg-accent-soft px-2 py-0.5 text-xs font-bold tracking-[0.02em] text-accent-ink">
                {awardBadge}
              </span>
            )}
            {hasSkills ? (
              visibleSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex shrink-0 items-center rounded-[6px] bg-page px-2 py-0.5 text-xs font-medium text-ink-soft"
                >
                  {skill}
                </span>
              ))
            ) : (
              meta && <span className="min-w-0 truncate text-xs text-ink-soft">{meta}</span>
            )}
          </div>
        </div>
        {externalUrl && (
          <ExternalLink
            href={externalUrl}
            aria-label={`Abrir ${title}`}
            className="pointer-events-auto relative z-30 -m-1.5 grid size-8 shrink-0 place-items-center rounded-full text-ink-soft transition-colors duration-200 hover:bg-page hover:text-ink"
          >
            <ExternalIcon className="size-4" />
          </ExternalLink>
        )}
      </div>
    </article>
  )
}
