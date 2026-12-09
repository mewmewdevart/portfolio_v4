import { useMemo, useState } from 'react'
import { getSectionById, prioritizeShowcaseItems, PROJECT_KINDS, sectionBreadcrumbLabels } from '../../data/content'
import { handleSpaLinkClick } from '../../hooks/useProjectRoute'
import type { ProjectKind } from '../../types'
import { Container } from '../ui/Container'
import { ShowcaseCard } from '../ui/ShowcaseCard'

interface SectionProjectsPageProps {
  sectionId: string
}

type CategoryFilter = 'Todos' | ProjectKind

/** Full section listing page with ready-to-use category filters (Trabalho, Estudo) and search. */
export function SectionProjectsPage({ sectionId }: SectionProjectsPageProps) {
  const section = getSectionById(sectionId)
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('Todos')
  const [searchQuery, setSearchQuery] = useState('')

  const counts = useMemo(() => {
    const items = section?.items ?? []
    const byKind: Record<ProjectKind, number> = {
      Trabalho: 0,
      Desafio: 0,
      Estudo: 0,
    }
    for (const item of items) {
      byKind[item.tipo] += 1
    }
    return {
      Todos: items.length,
      ...byKind,
    }
  }, [section])

  const filteredItems = useMemo(() => {
    if (!section) return []
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return prioritizeShowcaseItems(section.items).filter((item) => {
      if (activeFilter !== 'Todos' && item.tipo !== activeFilter) {
        return false
      }
      if (!normalizedQuery) {
        return true
      }
      const haystack = [item.title, item.subtitle, item.context ?? '', item.tipo, ...item.skills].join(' ').toLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [section, activeFilter, searchQuery])

  if (!section) {
    return (
      <section className="bg-panel pt-[120px] pb-24">
        <Container width="narrow" className="max-w-[740px] text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-ink-muted uppercase">404 · Seção</p>
          <h1 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">Seção não encontrada</h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            A seção informada não existe ou não está disponível no momento.
          </p>
          <a
            href="/#web"
            onClick={handleSpaLinkClick}
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-7 text-sm font-bold tracking-wider text-white shadow-soft transition-[background-color,box-shadow,translate] duration-200 ease-out hover:-translate-y-px hover:bg-ink/85 hover:shadow-[0_4px_12px_rgb(0_0_0/0.18)] active:translate-y-0"
          >
            <span aria-hidden="true">←</span>
            Voltar para os projetos
          </a>
        </Container>
      </section>
    )
  }

  const filterOptions: CategoryFilter[] = ['Todos', ...PROJECT_KINDS]
  const hasActiveFilters = activeFilter !== 'Todos' || searchQuery.trim().length > 0

  const resetFilters = () => {
    setActiveFilter('Todos')
    setSearchQuery('')
  }

  return (
    <div>
      <header className=" bg-panel pt-[96px] pb-6 sm:pt-[116px] sm:pb-6">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-soft">
              <li>
                <a href="/" onClick={handleSpaLinkClick} className="transition-colors hover:text-ink">
                  Início
                </a>
              </li>
              <li aria-hidden="true" className="text-ink-muted">
                /
              </li>
              <li aria-current="page" className="text-ink-muted">
                {sectionBreadcrumbLabels[section.id]}
              </li>
            </ol>
          </nav>

          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-ink-muted uppercase">
                Todos os projetos · {section.items.length} {section.items.length === 1 ? 'item' : 'itens'}
              </p>
              <h1 id="section-page-title" className="mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-4xl">
                {section.title}
              </h1>
              <p className="mt-2 max-w-[600px] text-sm leading-relaxed text-ink-soft sm:text-base">{section.subtitle}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
            <div role="group" aria-label="Filtrar projetos por categoria" className="flex flex-wrap items-center gap-2">
              {filterOptions.map((option) => {
                const isActive = activeFilter === option
                const isDisabled = option !== 'Todos' && counts[option] === 0
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={isDisabled}
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(option)}
                    className={`inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs font-bold tracking-wide transition-colors duration-200 ${
                      isActive
                        ? 'cursor-pointer bg-ink text-white shadow-soft'
                        : isDisabled
                          ? 'cursor-not-allowed bg-page/60 text-ink-muted opacity-55'
                          : 'cursor-pointer bg-page text-ink hover:bg-bubble/80'
                    }`}
                  >
                    <span>{option}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-xs leading-none ${
                        isActive ? 'bg-white/20 text-white' : 'bg-panel text-ink-soft'
                      }`}
                    >
                      {counts[option]}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="section-project-search" className="sr-only">
                Pesquisar projetos em {section.title}
              </label>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-muted"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="section-project-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Pesquisar título ou tecnologia..."
                className="h-11 w-full rounded-full border border-line bg-page pr-4 pl-9 text-base text-ink sm:text-sm transition-colors placeholder:text-ink-muted focus:border-ink/40 focus:bg-panel"
              />
            </div>
          </div>
        </Container>
      </header>

      <section aria-labelledby="section-page-title" className="min-h-[45vh] bg-page py-12 sm:py-16">
        <Container>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-soft">
            <p aria-live="polite">
              Exibindo <strong className="font-semibold text-ink">{filteredItems.length}</strong> de{' '}
              <strong className="font-semibold text-ink">{section.items.length}</strong>{' '}
              {section.items.length === 1 ? 'projeto' : 'projetos'}
              {activeFilter !== 'Todos' ? ` em ${activeFilter}` : ''}
            </p>
            {hasActiveFilters && filteredItems.length > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer font-bold tracking-wider text-ink uppercase transition-colors hover:text-accent-ink"
              >
                Limpar filtros
              </button>
            )}
          </div>

          {filteredItems.length > 0 ? (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {filteredItems.map((item) => (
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
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto max-w-[460px] rounded-card bg-panel px-6 py-12 text-center shadow-[0_1px_4px_rgb(0_0_0/0.06)]">
              <p className="text-sm font-bold text-ink">Nenhum projeto encontrado</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                Não há itens que correspondam aos filtros atuais nesta seção.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-ink px-6 text-xs font-bold tracking-wider text-white shadow-soft transition-[background-color,box-shadow,translate] duration-200 ease-out hover:-translate-y-px hover:bg-ink/85 hover:shadow-[0_4px_12px_rgb(0_0_0/0.18)] active:translate-y-0"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </Container>
      </section>
    </div>
  )
}
