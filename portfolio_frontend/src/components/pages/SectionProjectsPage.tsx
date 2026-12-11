import { useEffect, useMemo, useState } from 'react'
import {
  getSectionById,
  prioritizeShowcaseItems,
  PROJECT_KINDS,
  sectionBreadcrumbLabels,
  sectionLabels,
} from '../../data/content'
import { handleSpaLinkClick } from '../../hooks/useProjectRoute'
import type { ProjectCategory, ProjectKind, ShowcaseItem } from '../../types'
import { Container } from '../ui/Container'
import { ShowcaseCard } from '../ui/ShowcaseCard'

interface SectionProjectsPageProps {
  sectionId: string
  initialCategory?: ProjectCategory
}

type CategoryFilter = 'Todos' | ProjectCategory
type KindFilter = 'Todos' | ProjectKind

function matchesSearch(item: ShowcaseItem, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true
  const haystack = [item.title, item.subtitle, item.context ?? '', item.tipo, sectionLabels[item.categoria], ...item.skills]
    .join(' ')
    .toLowerCase()
  return haystack.includes(normalizedQuery)
}

function readInitialFilters(
  allowedCategories: ProjectCategory[],
  availableKinds: ProjectKind[],
  fallbackCategory?: ProjectCategory,
): { area: CategoryFilter; tipo: KindFilter; query: string } {
  const defaultArea: CategoryFilter =
    fallbackCategory && allowedCategories.includes(fallbackCategory) ? fallbackCategory : 'Todos'

  if (typeof window === 'undefined') {
    return { area: defaultArea, tipo: 'Todos', query: '' }
  }

  const params = new URLSearchParams(window.location.search)
  const rawArea = params.get('area') as ProjectCategory | null
  const rawTipo = params.get('tipo') as ProjectKind | null
  const rawQuery = params.get('q') ?? ''

  return {
    area: rawArea && allowedCategories.includes(rawArea) ? rawArea : defaultArea,
    tipo: rawTipo && availableKinds.includes(rawTipo) ? rawTipo : 'Todos',
    query: rawQuery,
  }
}

/** Full section listing page with a compact segmented area filter, toggleable type chips, and search. */
export function SectionProjectsPage({ sectionId, initialCategory }: SectionProjectsPageProps) {
  const section = getSectionById(sectionId)
  const allowedCategories = useMemo(() => section?.categories ?? [], [section])
  const availableKinds = useMemo(
    () => PROJECT_KINDS.filter((kind) => section?.items.some((item) => item.tipo === kind)),
    [section],
  )

  const initialFilters = useMemo(
    () => readInitialFilters(allowedCategories, availableKinds, initialCategory),
    [allowedCategories, availableKinds, initialCategory],
  )

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(initialFilters.area)
  const [activeKind, setActiveKind] = useState<KindFilter>(initialFilters.tipo)
  const [searchQuery, setSearchQuery] = useState(initialFilters.query)

  useEffect(() => {
    if (!section || typeof window === 'undefined') return
    const params = new URLSearchParams()
    if (section.categories.length > 1 && activeCategory !== 'Todos') {
      params.set('area', activeCategory)
    }
    if (activeKind !== 'Todos') {
      params.set('tipo', activeKind)
    }
    const trimmed = searchQuery.trim()
    if (trimmed) {
      params.set('q', trimmed)
    }
    const nextSearch = params.toString()
    const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}`
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.replaceState(null, '', nextUrl)
    }
  }, [section, activeCategory, activeKind, searchQuery])

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const { categoryCounts, kindCounts } = useMemo(() => {
    const items = section?.items ?? []
    const catCounts: Record<string, number> = { Todos: 0 }
    for (const category of allowedCategories) {
      catCounts[category] = 0
    }
    const kCounts: Record<ProjectKind, number> = { Trabalho: 0, Desafio: 0, Comunidade: 0, Estudo: 0 }

    for (const item of items) {
      if (!matchesSearch(item, normalizedQuery)) continue
      if (activeKind === 'Todos' || item.tipo === activeKind) {
        catCounts.Todos += 1
        catCounts[item.categoria] = (catCounts[item.categoria] ?? 0) + 1
      }
      if (activeCategory === 'Todos' || item.categoria === activeCategory) {
        kCounts[item.tipo] += 1
      }
    }
    return { categoryCounts: catCounts, kindCounts: kCounts }
  }, [section, allowedCategories, activeCategory, activeKind, normalizedQuery])

  const filteredItems = useMemo(() => {
    if (!section) return []
    return prioritizeShowcaseItems(section.items).filter((item) => {
      if (activeCategory !== 'Todos' && item.categoria !== activeCategory) return false
      if (activeKind !== 'Todos' && item.tipo !== activeKind) return false
      return matchesSearch(item, normalizedQuery)
    })
  }, [section, activeCategory, activeKind, normalizedQuery])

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
            href="/#desenvolvimento"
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

  const showAreaFilter = section.categories.length > 1
  const showKindFilter = availableKinds.length > 1
  const showFilterBar = section.items.length > 1
  const hasActiveFilters = activeCategory !== 'Todos' || activeKind !== 'Todos' || searchQuery.trim().length > 0

  const areaOptions: Array<{ value: CategoryFilter; label: string; count: number }> = [
    { value: 'Todos', label: 'Todos', count: categoryCounts.Todos ?? 0 },
    ...section.categories.map((category) => ({
      value: category,
      label: sectionLabels[category],
      count: categoryCounts[category] ?? 0,
    })),
  ]

  const resetFilters = () => {
    setActiveCategory('Todos')
    setActiveKind('Todos')
    setSearchQuery('')
  }

  return (
    <div>
      <header className="bg-panel pt-[96px] pb-6 sm:pt-[116px] sm:pb-8">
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

          <div className="mt-5">
            <h1 id="section-page-title" className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
              {section.title}
            </h1>
            <p className="mt-2 max-w-[600px] text-sm leading-relaxed text-ink-soft sm:text-base">{section.subtitle}</p>
          </div>

          {showFilterBar && (
            <div className="mt-7 flex flex-col gap-3 border-t border-line pt-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2.5">
                {showAreaFilter && (
                  <div role="group" aria-label="Filtrar projetos por área" className="flex flex-wrap items-center gap-1.5">
                    {areaOptions.map((option) => {
                      const isActive = activeCategory === option.value
                      const isDisabled = option.value !== 'Todos' && option.count === 0 && !isActive
                      return (
                        <button
                          key={option.value}
                          type="button"
                          disabled={isDisabled}
                          aria-pressed={isActive}
                          onClick={() => setActiveCategory(option.value)}
                          className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors duration-200 ${
                            isActive
                              ? 'cursor-pointer bg-ink text-white shadow-soft'
                              : isDisabled
                                ? 'cursor-not-allowed bg-page/60 text-ink-muted opacity-50'
                                : 'cursor-pointer bg-page text-ink-soft hover:bg-bubble/80 hover:text-ink'
                          }`}
                        >
                          <span>{option.label}</span>
                          <span className={`text-[11px] tabular-nums ${isActive ? 'text-white/75' : 'text-ink-muted'}`}>
                            {option.count}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                )}

                {showAreaFilter && showKindFilter && <span aria-hidden="true" className="hidden h-5 w-px bg-line sm:block" />}

                {showKindFilter && (
                  <div role="group" aria-label="Filtrar projetos por tipo" className="flex flex-wrap items-center gap-1.5">
                    {availableKinds.map((kind) => {
                      const isActive = activeKind === kind
                      const count = kindCounts[kind]
                      const isDisabled = count === 0 && !isActive
                      return (
                        <button
                          key={kind}
                          type="button"
                          disabled={isDisabled}
                          aria-pressed={isActive}
                          onClick={() => setActiveKind(isActive ? 'Todos' : kind)}
                          className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-bold transition-colors duration-200 ${
                            isActive
                              ? 'cursor-pointer border-ink bg-ink text-white shadow-soft'
                              : isDisabled
                                ? 'cursor-not-allowed border-line/60 bg-page/50 text-ink-muted opacity-50'
                                : 'cursor-pointer border-line bg-panel text-ink-soft hover:border-ink/30 hover:text-ink'
                          }`}
                        >
                          <span>{kind}</span>
                          <span className={`text-[11px] tabular-nums ${isActive ? 'text-white/75' : 'text-ink-muted'}`}>
                            {count}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              <div className="relative w-full shrink-0 lg:w-64">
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
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Buscar por nome ou tech..."
                  className={`h-10 w-full rounded-full border border-line bg-page pl-9 text-base text-ink transition-colors placeholder:text-ink-muted focus:border-ink/40 focus:bg-panel sm:text-sm ${
                    searchQuery ? 'pr-9' : 'pr-4'
                  }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpar busca"
                    className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-ink-muted transition-colors hover:bg-panel hover:text-ink"
                  >
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-3.5" aria-hidden="true">
                      <path d="M4 4l8 8M12 4l-8 8" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          )}
        </Container>
      </header>

      <section aria-labelledby="section-page-title" className="min-h-[45vh] bg-page py-12 sm:py-16">
        <Container>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-soft">
            <p aria-live="polite">
              {hasActiveFilters ? (
                <>
                  <strong className="font-semibold text-ink">{filteredItems.length}</strong> de{' '}
                  <strong className="font-semibold text-ink">{section.items.length}</strong>{' '}
                  {section.items.length === 1 ? 'projeto' : 'projetos'}
                </>
              ) : (
                <>
                  <strong className="font-semibold text-ink">{section.items.length}</strong>{' '}
                  {section.items.length === 1 ? 'projeto' : 'projetos'}
                </>
              )}
            </p>
            {hasActiveFilters && (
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
