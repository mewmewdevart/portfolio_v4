import type { ReactNode } from 'react'
import { getProjectHref } from '../../hooks/useProjectRoute'
import { ExternalIcon, ExternalLink } from './ExternalLink'
import { PlaceholderImage } from './PlaceholderImage'

interface ShowcaseCardProps {
  id: string
  title: string
  externalUrl?: string
  imageLabel?: string
  image?: string
  /** Small text line(s) under the title */
  meta: ReactNode
}

/**
 * Full-bleed image card with the title over a dark bottom gradient.
 * Clicking the card opens the internal project page; the external icon opens the live/hosted URL in a new tab.
 */
export function ShowcaseCard({ id, title, externalUrl, imageLabel = title, image, meta }: ShowcaseCardProps) {
  return (
    <article className="group relative aspect-[443/233] overflow-hidden rounded-tile bg-placeholder">
      <PlaceholderImage src={image} label={imageLabel} className="size-full transition-transform duration-500 ease-out group-hover:scale-105" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />

      {/* Link principal cobrindo todo o card */}
      <a href={getProjectHref(id)} aria-label={`Ver detalhes de ${title}`} className="absolute inset-0 z-10 rounded-tile" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-4 text-white">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-sm leading-snug font-bold">{title}</h3>
          <div className="mt-1 truncate text-[11px] opacity-90">{meta}</div>
        </div>
        {externalUrl && (
          <ExternalLink
            href={externalUrl}
            aria-label={`Abrir ${title}`}
            className="pointer-events-auto relative z-30 -m-1.5 grid size-8 shrink-0 place-items-center rounded-full text-white/90 transition-all duration-200 hover:scale-110 hover:bg-white/20 hover:text-white"
          >
            <ExternalIcon className="size-4" />
          </ExternalLink>
        )}
      </div>
    </article>
  )
}
