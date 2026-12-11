import { useRef } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import type { SectionTone, ShowcaseItem, TitleEffect } from '../../types'
import { Container } from '../ui/Container'
import { SectionTitle } from '../ui/SectionTitle'
import { ShowcaseCard } from '../ui/ShowcaseCard'

interface ShowcaseSectionProps {
  id: string
  title: string
  subtitle: string
  effect: TitleEffect
  tone: SectionTone
  items: ShowcaseItem[]
}

/** Shared showcase grid displaying up to 6 curated projects per section. */
export function ShowcaseSection({ id, title, subtitle, effect, tone, items }: ShowcaseSectionProps) {
  const scope = useRef<HTMLElement>(null)
  useScrollReveal(scope)
  const titleId = `${id}-title`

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
      </Container>
    </section>
  )
}
