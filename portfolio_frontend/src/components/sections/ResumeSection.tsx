import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'
import type { ExperienceItem } from '../../types'

interface ResumeSectionProps {
  id: string
  title: string
  icon: IconDefinition
  items: ExperienceItem[]
  /** Label of the highlight badge shown on `current` items. */
  currentLabel?: string
  /** Accessible label for the tag list inside each item. */
  tagsLabel?: string
  /** Opens the first item by default. */
  openFirst?: boolean
}

/**
 * Editorial, resume-style list rendered inside the hero (Experiência, Formação).
 * Built on native `<details>` so it works without JS, is fully indexable after
 * prerender, and gets keyboard / screen reader semantics for free. The shared
 * `name` makes each list an exclusive accordion in supporting browsers.
 */
export function ResumeSection({
  id,
  title,
  icon,
  items,
  currentLabel = 'Atual',
  tagsLabel = 'Tecnologias',
  openFirst = false,
}: ResumeSectionProps) {
  if (items.length === 0) return null

  const titleId = `${id}-title`
  const [iconWidth, iconHeight, , , iconPathData] = icon.icon
  const iconPath = Array.isArray(iconPathData) ? iconPathData[0] : iconPathData

  return (
    <section id={id} aria-labelledby={titleId} className="px-2 sm:px-4">
      <div className="mx-auto max-w-[740px]">
        <div className="flex items-center gap-2 text-ink">
          <svg viewBox={`0 0 ${iconWidth} ${iconHeight}`} fill="currentColor" aria-hidden="true" className="size-3.5 shrink-0">
            <path d={iconPath} />
          </svg>
          <h2 id={titleId} className="text-[13px] font-bold">
            {title}
          </h2>
        </div>

        <ul className="mt-3 border-t border-line">
          {items.map((item, index) => (
            <li key={item.id} className="border-b border-line">
              <details name={id} open={openFirst && index === 0} className="group">
                <summary className="-mx-3 grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1 rounded-control px-3 py-3.5 transition-colors duration-200 select-none hover:bg-page sm:grid-cols-[136px_minmax(0,1fr)_auto] [&::-webkit-details-marker]:hidden">
                  <span className="col-span-2 row-start-1 text-xs leading-5 whitespace-nowrap text-ink-muted sm:col-span-1 sm:col-start-1 sm:pt-px">
                    {item.period}
                  </span>

                  <span className="col-start-1 row-start-2 min-w-0 sm:col-start-2 sm:row-start-1">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-[13px] font-bold text-ink sm:text-sm">{item.role}</span>
                      {item.current && (
                        <span className="rounded-[6px] bg-accent-soft px-2 py-px text-[11px] font-bold tracking-wide text-accent-ink uppercase">
                          {currentLabel}
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-soft">
                      {item.organization}
                      {item.location ? ` · ${item.location}` : ''}
                    </span>
                    <span className="mt-1.5 block text-xs leading-relaxed text-ink group-open:hidden">{item.summary}</span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="col-start-2 row-start-2 grid size-10 place-items-center self-center rounded-full border border-line bg-panel text-ink shadow-[0_1px_3px_rgb(0_0_0/0.06)] transition-[background-color,border-color,color,scale] duration-200 group-hover:scale-105 group-hover:border-ink/25 group-open:border-transparent group-open:bg-accent-soft group-open:text-accent-ink sm:col-start-3 sm:row-start-1"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-[18px] transition-transform duration-300 group-open:rotate-180"
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </span>
                </summary>

                <div className="experience-details pb-4 sm:pl-[152px]">
                  {item.details.length > 0 && (
                    <ul className="space-y-1.5 text-xs leading-relaxed text-ink sm:text-[13px]">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {(item.badge || item.tags.length > 0) && (
                    <ul aria-label={tagsLabel} className={`flex flex-wrap gap-1.5 ${item.details.length > 0 ? 'mt-3' : ''}`}>
                      {item.badge && <li className="rounded-[6px] bg-ink px-2 py-0.5 text-xs font-bold text-white">{item.badge}</li>}
                      {item.tags.map((tag) => (
                        <li key={tag} className="rounded-[6px] bg-page px-2 py-0.5 text-xs font-medium text-ink-soft">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
