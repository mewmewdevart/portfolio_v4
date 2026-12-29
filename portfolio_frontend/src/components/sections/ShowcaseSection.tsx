import { useRef } from 'react'
import { getProjectsHref, handleSpaLinkClick } from '../../hooks/useProjectRoute'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { useI18n } from '../../i18n'
import type { SectionTone, ShowcaseItem, ShowcaseSectionId, TitleEffect } from '../../types'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'
import { SectionTitle } from '../ui/SectionTitle'
import { ShowcaseCard } from '../ui/ShowcaseCard'

interface ShowcaseSectionProps {
  id: ShowcaseSectionId
  title: string
  subtitle: string
  effect: TitleEffect
  tone: SectionTone
  items: ShowcaseItem[]
  totalCount?: number
}

/** Shared showcase grid displaying up to 6 curated projects per section, with a "Ver mais" CTA when more exist. */
export function ShowcaseSection({ id, title, subtitle, effect, tone, items, totalCount }: ShowcaseSectionProps) {
  const { t } = useI18n()
  const scope = useRef<HTMLElement>(null)
  useScrollReveal(scope)
  const titleId = `${id}-title`
  const hasMore = (totalCount ?? items.length) > items.length

  return (
    <section ref={scope} id={id} aria-labelledby={titleId} className={`py-16 sm:py-24 ${tone === 'muted' ? 'bg-page' : 'bg-panel'}`}>
      <SectionTitle id={titleId} title={title} subtitle={subtitle} effect={effect} />
      <Container>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} data-reveal className="min-w-0">
              <ShowcaseCard
                id={item.id}
                title={item.title}
                format={item.format}
                externalUrl={item.linkProjeto || item.linkCodigo}
                image={item.image}
                imageLabel={item.imageLabel ?? item.title}
                badge={item.tipo}
                awardBadge={item.awardBadge}
                skills={item.skills}
                previewImage={item.gallery.find((entry) => entry.src !== item.image)?.src ?? item.tabletImage ?? item.mobileImage}
              />
            </li>
          ))}
        </ul>

        {hasMore && (
          <div className="mt-10 flex justify-center sm:mt-12">
            <ButtonLink
              href={getProjectsHref(id)}
              onClick={handleSpaLinkClick}
              aria-label={t.showcase.viewAllAriaLabel(totalCount ?? items.length, title)}
            >
              {t.showcase.viewMore}
            </ButtonLink>
          </div>
        )}
      </Container>
    </section>
  )
}
