import type { ReactNode } from 'react'
import { getProjectHref } from '../../hooks/useProjectRoute'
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
  /** Focused stack tags rendered as subtle badges */
  skills?: string[]
  /** Fallback text line under the title when skills are omitted */
  meta?: ReactNode
}

/**
 * Showcase card with a clean 1.9:1 banner on top and an editorial caption strip below.
 * Clicking the card opens the internal project page; the external icon opens the live/hosted URL in a new tab.
 */
export function ShowcaseCard({ id, title, format, externalUrl, imageLabel = title, image, badge, skills, meta }: ShowcaseCardProps) {
  const hasSkills = Boolean(skills && skills.length > 0)

  return (
    <article className="group relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-tile bg-panel shadow-[0_1px_4px_rgb(0_0_0/0.06)] transition-shadow duration-200 hover:shadow-[0_4px_14px_rgb(0_0_0/0.09)]">
      <div className="relative aspect-[1200/630] w-full shrink-0 overflow-hidden bg-placeholder">
        <PlaceholderImage src={image} label={imageLabel} className="size-full object-top" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/[0.06] transition-opacity duration-200 group-hover:opacity-0" />
      </div>

      {/* Link principal cobrindo todo o card */}
      <a href={getProjectHref(id)} aria-label={`Ver detalhes de ${title}`} className="absolute inset-0 z-10 rounded-tile" />

      <div className="pointer-events-none relative z-20 flex flex-1 min-w-0 items-center justify-between gap-3 border-t border-line/70 bg-panel px-4 py-3 text-ink">
        <div className="min-w-0 flex-1">
          {format && (
            <p className="truncate text-[10px] font-bold tracking-[0.06em] text-ink-muted uppercase">{format}</p>
          )}
          <h3 className="truncate text-sm leading-snug font-bold">{title}</h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {badge && (
              <span className="inline-flex items-center rounded-[6px] bg-bubble px-2 py-0.5 text-[10px] font-bold tracking-[0.03em] text-ink">
                {badge}
              </span>
            )}
            {hasSkills ? (
              skills!.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-[6px] bg-page px-1.5 py-0.5 text-[10px] font-medium text-ink-soft"
                >
                  {skill}
                </span>
              ))
            ) : (
              meta && <span className="min-w-0 truncate text-[11px] text-ink-soft">{meta}</span>
            )}
          </div>
        </div>
        {externalUrl && (
          <ExternalLink
            href={externalUrl}
            aria-label={`Abrir ${title}`}
            className="pointer-events-auto relative z-30 -m-1.5 grid size-8 shrink-0 place-items-center rounded-full text-ink-soft transition-all duration-200 hover:scale-110 hover:bg-page hover:text-ink"
          >
            <ExternalIcon className="size-4" />
          </ExternalLink>
        )}
      </div>
    </article>
  )
}
