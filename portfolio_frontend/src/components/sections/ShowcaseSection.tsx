import { useRef, type ReactNode } from 'react'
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
  /** Background band: sections alternate between the two tones */
  tone: SectionTone
  items: ShowcaseItem[]
  /** Optional custom item renderer; defaults to the standard ShowcaseCard. */
  renderItem?: (item: ShowcaseItem) => ReactNode
}

/**
 * Shared layout for every grid section: full-width band, animated title and a
 * responsive grid (1 → 2 → 3 columns, max 1500px wide).
 */
export function ShowcaseSection({ id, title, subtitle, effect, tone, items, renderItem }: ShowcaseSectionProps) {
  const scope = useRef<HTMLElement>(null)
  useScrollReveal(scope)
  const titleId = `${id}-title`

  return (
    <section ref={scope} id={id} aria-labelledby={titleId} className={`py-[72px] sm:py-[100px] ${tone === 'muted' ? 'bg-page' : 'bg-panel'}`}>
      <SectionTitle id={titleId} title={title} subtitle={subtitle} effect={effect} />
      <Container>
        <ul className="grid gap-4 py-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} data-reveal>
              {renderItem ? (
                renderItem(item)
              ) : (
                <ShowcaseCard
                  title={item.title}
                  url={item.url}
                  image={item.image}
                  imageLabel={item.imageLabel ?? item.title}
                  meta={item.caption}
                />
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
