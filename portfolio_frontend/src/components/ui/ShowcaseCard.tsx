import { useState, type FocusEvent, type ReactNode } from 'react'
import { getProjectHref, handleSpaLinkClick } from '../../hooks/useProjectRoute'
import { useI18n } from '../../i18n'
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
  /** Second image revealed with a crossfade while the card is hovered or focused (a "spoiler" of the project). */
  previewImage?: string
}

/**
 * Reveals the preview image while the card is hovered (mouse) or focused (keyboard).
 * Ignored on touch-only devices; the image only loads on the first hover. Reduced motion is handled by the global CSS rule.
 */
function useHoverPreview(enabled: boolean) {
  const [showing, setShowing] = useState(false)
  const [armed, setArmed] = useState(false)

  const show = () => {
    if (!enabled) return
    setArmed(true)
    setShowing(true)
  }
  const hide = () => setShowing(false)

  const handlers = {
    onMouseEnter: () => {
      if (window.matchMedia('(hover: hover)').matches) show()
    },
    onMouseLeave: hide,
    onFocus: show,
    onBlur: (event: FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) hide()
    },
  }

  return { showing, armed, handlers }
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
  Comunidade: 'bg-secondary-soft text-ink',
  Estudo: 'border border-line bg-page text-ink-soft',
}

/**
 * Showcase card with a clean 1.9:1 banner on top and an editorial caption strip below (max 3 lines).
 * Clicking the card opens the internal project page; the external icon opens the live/hosted URL in a new tab.
 */
export function ShowcaseCard({
  id,
  title,
  format,
  externalUrl,
  imageLabel = title,
  image,
  badge,
  awardBadge,
  skills,
  meta,
  previewImage,
}: ShowcaseCardProps) {
  const { t } = useI18n()
  const badgeLabel = badge ? t.showcase.projectKinds[badge] : undefined
  const visibleSkills = selectCardSkills(skills, badge, awardBadge)
  const hasSkills = visibleSkills.length > 0
  const preview = image && previewImage && previewImage !== image ? previewImage : undefined
  const { showing, armed, handlers } = useHoverPreview(Boolean(preview))

  return (
    <article
      {...handlers}
      className="group relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-tile border border-line/70 bg-panel shadow-card transition-shadow duration-200 hover:shadow-card-hover">
      <div className="relative aspect-[1200/630] w-full shrink-0 overflow-hidden bg-placeholder">
        <PlaceholderImage src={image} label={imageLabel} loading="lazy" className="size-full object-top" />
        {armed && preview && (
          <img
            src={preview}
            alt=""
            aria-hidden="true"
            decoding="async"
            className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-300 ease-out ${
              showing ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/[0.06] transition-opacity duration-200 group-hover:opacity-0" />
      </div>

      {/* Link principal cobrindo todo o card */}
      <a href={getProjectHref(id)} onClick={handleSpaLinkClick} aria-label={t.showcase.cardViewDetailsAria(title)} className="absolute inset-0 z-10 rounded-tile" />

      <div className="pointer-events-none relative z-20 flex flex-1 min-w-0 items-center justify-between gap-3 border-t border-line/70 bg-panel px-4 py-3.5 text-ink">
        <div className="min-w-0 flex-1">
          {format && (
            <p className="truncate text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">{format}</p>
          )}
          <h3 className="mt-0.5 truncate text-[15px] leading-snug font-bold text-ink">{title}</h3>
          <div className="mt-2 flex flex-nowrap items-center gap-1.5 overflow-hidden">
            {badge && (
              <span className={`inline-flex shrink-0 items-center rounded-[6px] px-2 py-0.5 text-xs font-bold tracking-[0.02em] ${BADGE_VARIANT_CLASSES[badge]}`}>
                {badgeLabel}
              </span>
            )}
            {awardBadge && (
              <span className="inline-flex shrink-0 items-center rounded-[6px] bg-secondary-soft px-2 py-0.5 text-xs font-bold tracking-[0.02em] text-ink">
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
            aria-label={t.showcase.cardOpenExternalAria(title)}
            className="pointer-events-auto relative z-30 -m-1.5 grid size-8 shrink-0 place-items-center rounded-full text-ink-soft transition-colors duration-200 hover:bg-page hover:text-ink"
          >
            <ExternalIcon className="size-4" />
          </ExternalLink>
        )}
      </div>
    </article>
  )
}
