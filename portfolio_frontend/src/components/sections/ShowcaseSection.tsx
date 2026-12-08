import { useRef } from 'react'
import { getSectionHref } from '../../hooks/useProjectRoute'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import type { SectionTone, ShowcaseItem, TitleEffect } from '../../types'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'
import { SectionTitle } from '../ui/SectionTitle'
import { ShowcaseCard } from '../ui/ShowcaseCard'

const MAX_HOME_CARDS = 6

interface ShowcaseSectionProps {
  id: string
  title: string
  subtitle: string
  effect: TitleEffect
  tone: SectionTone
  items: ShowcaseItem[]
}

/** Shared grid section with animated header, up to 6 cards, and a "Ver mais" button when more exist. */
export function ShowcaseSection({ id, title, subtitle, effect, tone, items }: ShowcaseSectionProps) {
  const scope = useRef<HTMLElement>(null)
  useScrollReveal(scope)
  const titleId = `${id}-title`
  const visibleItems = items.slice(0, MAX_HOME_CARDS)
  const hasMore = items.length > MAX_HOME_CARDS

  const gridClass =
    visibleItems.length === 1
      ? 'mx-auto grid max-w-[443px] grid-cols-1 gap-4 sm:gap-6'
      : visibleItems.length === 2
        ? 'mx-auto grid max-w-[910px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6'
        : 'grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3'

  return (
    <section ref={scope} id={id} aria-labelledby={titleId} className={`py-16 sm:py-24 ${tone === 'muted' ? 'bg-page' : 'bg-panel'}`}>
      <SectionTitle id={titleId} title={title} subtitle={subtitle} effect={effect} />
      <Container>
        <ul className={gridClass}>
          {visibleItems.map((item) => (
            <li key={item.id} data-reveal className="min-w-0">
              <ShowcaseCard
                id={item.id}
                title={item.title}
                externalUrl={item.linkProjeto || item.linkCodigo}
                image={item.image}
                imageLabel={item.imageLabel ?? item.title}
                badge={item.tipo}
                skills={item.skills}
              />
            </li>
          ))}
        </ul>

        {hasMore && (
          <div data-reveal className="mt-10 flex justify-center sm:mt-12">
            <ButtonLink href={getSectionHref(id)} size="md" aria-label={`Ver mais projetos de ${title}`}>
              Ver mais
            </ButtonLink>
          </div>
        )}
      </Container>
    </section>
  )
}
