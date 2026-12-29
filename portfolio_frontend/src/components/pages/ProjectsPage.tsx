import { useRef } from 'react'
import { getProjectsHref, handleSpaLinkClick, navigate } from '../../hooks/useProjectRoute'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { useI18n } from '../../i18n'
import type { ShowcaseSectionId } from '../../types'
import { Container } from '../ui/Container'
import { ShowcaseCard } from '../ui/ShowcaseCard'

interface ProjectsPageProps {
  activeSection?: ShowcaseSectionId
}

/** Full catalog of all published portfolio projects, filterable by section. */
export function ProjectsPage({ activeSection }: ProjectsPageProps) {
  const { t, allProjects, allShowcaseSections } = useI18n()
  const scope = useRef<HTMLDivElement>(null)
  useScrollReveal(scope)

  const currentSection = activeSection
    ? allShowcaseSections.find((section) => section.id === activeSection)
    : undefined

  const visibleItems = currentSection ? currentSection.items : allProjects
  const headingTitle = currentSection ? currentSection.title : t.projectsPage.allProjectsTitle
  const headingSubtitle = currentSection
    ? currentSection.subtitle
    : t.projectsPage.allProjectsSubtitle

  const handleFilterClick = (sectionId?: ShowcaseSectionId) => {
    navigate(getProjectsHref(sectionId))
  }

  return (
    <div ref={scope} className="min-h-screen bg-page pt-[62px]">
      <section aria-labelledby="projects-catalog-title" className="py-12 sm:py-16">
        <Container>
          <a
            href="/"
            onClick={handleSpaLinkClick}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-xs font-bold tracking-[0.08em] text-ink uppercase shadow-card transition-colors duration-200 hover:bg-page"
          >
            <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12.5 15L7.5 10l5-5" />
            </svg>
            {t.projectsPage.backToHome}
          </a>

          <header className="mt-8">
            <h1 id="projects-catalog-title" className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              {headingTitle}
              <span className="text-primary">.</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
              {headingSubtitle} ({t.projectsPage.projectCount(visibleItems.length)}).
            </p>
          </header>

          <nav aria-label={t.projectsPage.filterNavLabel} className="mt-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={!activeSection}
              onClick={() => handleFilterClick(undefined)}
              className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold tracking-[0.06em] uppercase transition-colors duration-200 ${
                !activeSection
                  ? 'bg-ink text-white shadow-raised'
                  : 'border border-line bg-panel text-ink-soft hover:bg-page hover:text-ink'
              }`}
            >
              {t.projectsPage.filterAll}
              <span className={!activeSection ? 'text-white/80' : 'text-ink-muted'}>({allProjects.length})</span>
            </button>

            {allShowcaseSections.map((section) => {
              const isSelected = activeSection === section.id
              return (
                <button
                  key={section.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleFilterClick(section.id)}
                  className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold tracking-[0.06em] uppercase transition-colors duration-200 ${
                    isSelected
                      ? 'bg-ink text-white shadow-raised'
                      : 'border border-line bg-panel text-ink-soft hover:bg-page hover:text-ink'
                  }`}
                >
                  {section.title}
                  <span className={isSelected ? 'text-white/80' : 'text-ink-muted'}>({section.items.length})</span>
                </button>
              )
            })}
          </nav>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <li key={item.id} className="min-w-0">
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
                  previewImage={
                    item.gallery.find((entry) => entry.src !== item.image)?.src ?? item.tabletImage ?? item.mobileImage
                  }
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  )
}
