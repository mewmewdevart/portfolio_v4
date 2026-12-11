import { useEffect, useState } from 'react'
import { getAdjacentProjects, getProjectById, getSectionIdForCategory, sectionBreadcrumbLabels, sectionLabels } from '../../data/content'
import { getProjectHref, getSectionHref, handleSpaLinkClick } from '../../hooks/useProjectRoute'
import type { ProjectKind } from '../../types'
import { Container } from '../ui/Container'
import { ExternalIcon, ExternalLink } from '../ui/ExternalLink'
import { getProjectImageSrcSet } from '../../lib/images'
import { PlaceholderImage } from '../ui/PlaceholderImage'

const DETAIL_BADGE_CLASSES: Record<ProjectKind, string> = {
  Trabalho: 'bg-ink text-white',
  Desafio: 'bg-bubble text-ink',
  Comunidade: 'bg-accent-soft text-accent-ink',
  Estudo: 'border border-line bg-panel text-ink-soft',
}

const TOC_LABELS = {
  sobre: 'Sobre o projeto',
  desafio: 'O desafio',
  decisoes: 'Decisões',
  entregas: 'Entregas',
  aprendizados: 'O que aprendi',
} as const

type TocId = keyof typeof TOC_LABELS

/** Tracks which case section is currently being read (the last one whose top passed the reading line). */
function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(ids[0] ?? null)
  const key = ids.join('|')

  useEffect(() => {
    const sectionIds = key ? key.split('|') : []
    if (sectionIds.length === 0) return
    let frame = 0
    const update = () => {
      frame = 0
      const readingLine = window.innerHeight * 0.3
      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= readingLine) current = id
      }
      // At the very bottom, the last section is the one being read even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sectionIds[sectionIds.length - 1]
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [key])

  return active
}

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  el.focus({ preventScroll: true })
}

interface ProjectDetailPageProps {
  projectId: string
}

/** Minimalist, focused project detail page with full-width hero image, 2-column editorial layout, and pager. */
export function ProjectDetailPage({ projectId }: ProjectDetailPageProps) {
  const project = getProjectById(projectId)
  const tocIds: TocId[] = project
    ? [
        ...(project.description.length > 0 ? (['sobre'] as const) : []),
        ...(project.problem ? (['desafio'] as const) : []),
        ...(project.decisions.length > 0 ? (['decisoes'] as const) : []),
        ...(project.highlights.length > 0 ? (['entregas'] as const) : []),
        ...(project.reflection.length > 0 ? (['aprendizados'] as const) : []),
      ]
    : []
  const activeSection = useActiveSection(tocIds)

  if (!project) {
    return (
      <section className="bg-page pt-[120px] pb-24">
        <Container className="max-w-[740px] text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-ink-muted uppercase">404 · Projeto</p>
          <h1 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">Projeto não encontrado</h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            O identificador informado não corresponde a nenhum item publicado no portfólio.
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

  const sectionId = getSectionIdForCategory(project.categoria)
  const categoryLabel = sectionLabels[project.categoria]
  const breadcrumbSectionLabel = sectionBreadcrumbLabels[sectionId]
  const sectionHref = getSectionHref(sectionId)
  const { prev, next } = getAdjacentProjects(project.id)
  const relatedVersions = project.relatedIds
    .map((id) => getProjectById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
  const heroImageSrc = project.image || project.tabletImage
  const heroImageAlt = project.imageLabel || project.tabletImageLabel || project.title
  const eyebrow = project.format ? `${categoryLabel} · ${project.format}` : categoryLabel

  return (
    <div className="bg-page pt-[90px] pb-20 sm:pt-[104px] sm:pb-24">
      <Container className="grid gap-y-8 sm:gap-y-10">
        {/* Breadcrumb */}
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
            <li>
              <a href={sectionHref} onClick={handleSpaLinkClick} className="transition-colors hover:text-ink">
                {breadcrumbSectionLabel}
              </a>
            </li>
            <li aria-hidden="true" className="text-ink-muted">
              /
            </li>
            <li aria-current="page" className="min-w-0 truncate text-ink-muted">
              {project.title}
            </li>
          </ol>
        </nav>

        <article aria-labelledby="project-detail-title" className="space-y-8 sm:space-y-10">
          {/* Imagem única em proporção natural para evitar cortes */}
          <figure className="overflow-hidden rounded-tile bg-panel shadow-[0_2px_10px_rgb(0_0_0/0.06)]">
            {heroImageSrc ? (
              <img
                src={heroImageSrc}
                srcSet={getProjectImageSrcSet(heroImageSrc)}
                sizes="(max-width: 1280px) calc(100vw - 2rem), 1248px"
                alt={heroImageAlt}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full bg-panel"
              />
            ) : (
              <div className="aspect-[1200/630] w-full overflow-hidden bg-placeholder">
                <PlaceholderImage label={heroImageAlt} loading="eager" fetchPriority="high" className="size-full" />
              </div>
            )}
          </figure>

          {/* Cabeçalho e badges */}
          <header className="space-y-4">
            <p className="text-xs font-bold tracking-[0.08em] text-ink-muted uppercase">{eyebrow}</p>
            <h1 id="project-detail-title" className="text-2xl leading-tight font-bold tracking-tight text-ink sm:text-3xl">
              {project.title}
            </h1>
            <p className="max-w-[780px] text-sm leading-relaxed text-ink-soft sm:text-base">{project.subtitle}</p>

            <ul aria-label="Categoria e tecnologias do projeto" className="flex flex-wrap items-center gap-1.5 pt-1">
              <li className={`rounded-[6px] px-2.5 py-1 text-xs font-bold ${DETAIL_BADGE_CLASSES[project.tipo]}`}>
                {project.tipo}
              </li>
              {project.awardBadge && (
                <li className="rounded-[6px] bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent-ink">
                  {project.awardBadge}
                </li>
              )}
              {project.skills.map((skill) => (
                <li key={skill} className="rounded-[6px] bg-panel px-2.5 py-1 text-xs font-medium text-ink-soft">
                  {skill}
                </li>
              ))}
            </ul>

            {project.results.length > 0 && (
              <dl
                aria-label="Resultados do projeto"
                className="grid grid-cols-2 gap-x-6 gap-y-7 border-y border-line py-7 sm:flex sm:flex-wrap sm:gap-x-0"
              >
                {project.results.map((result) => (
                  <div
                    key={result.rotulo}
                    className="flex min-w-0 flex-col-reverse sm:flex-auto sm:border-l sm:border-line sm:px-7 sm:first:border-l-0 sm:first:pl-0"
                  >
                    <dt className="mt-2.5 max-w-[22ch] text-xs leading-snug font-medium text-ink-soft">{result.rotulo}</dt>
                    <dd className="text-[30px] leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-ink tabular-nums sm:text-[40px] lg:text-[44px]">
                      {result.valor}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </header>

          {/* Corpo editorial em 2 colunas (texto à esquerda + metadados e CTAs à direita) */}
          <div className="grid grid-cols-1 gap-8 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-16">
            <div className="max-w-[68ch] space-y-8 [&>section]:scroll-mt-28 [&>section]:outline-none">
              {project.description.length > 0 && (
                <section id="sobre" tabIndex={-1} aria-labelledby="project-overview-heading">
                  <h2 id="project-overview-heading" className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">
                    Sobre o projeto
                  </h2>
                  <div className="mt-3.5 space-y-4 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {project.description.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              )}

              {project.problem && (
                <section id="desafio" tabIndex={-1} aria-labelledby="project-problem-heading" className="border-t border-line pt-8">
                  <h2 id="project-problem-heading" className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">
                    O desafio
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed font-medium text-ink sm:text-lg">{project.problem}</p>
                </section>
              )}

              {project.decisions.length > 0 && (
                <section id="decisoes" tabIndex={-1} aria-labelledby="project-decisions-heading" className="border-t border-line pt-8">
                  <h2 id="project-decisions-heading" className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">
                    Decisões
                  </h2>
                  <ol className="mt-3.5 space-y-4">
                    {project.decisions.map((decision, index) => (
                      <li key={decision.titulo} className="rounded-tile bg-panel p-5 shadow-[0_1px_4px_rgb(0_0_0/0.06)]">
                        <h3 className="flex items-baseline gap-2.5 text-[15px] leading-snug font-bold text-ink sm:text-base">
                          <span aria-hidden="true" className="text-xs font-bold text-accent-ink tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          {decision.titulo}
                        </h3>
                        {decision.contexto && <p className="mt-2 text-sm leading-relaxed text-ink-soft">{decision.contexto}</p>}
                        {decision.alternativas && decision.alternativas.length > 0 && (
                          <div className="mt-3">
                            <p className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">Considerado</p>
                            <ul className="mt-1.5 space-y-1.5 text-sm leading-relaxed text-ink-soft">
                              {decision.alternativas.map((option) => (
                                <li key={option} className="flex items-start gap-2.5">
                                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-line" />
                                  <span>{option}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div className="mt-3 rounded-[10px] bg-page px-4 py-3">
                          <p className="text-xs font-bold tracking-[0.04em] text-accent-ink uppercase">Escolha</p>
                          <p className="mt-1 text-sm leading-relaxed text-ink">{decision.escolha}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {project.highlights.length > 0 && (
                <section
                  id="entregas"
                  tabIndex={-1}
                  aria-labelledby="project-highlights-heading"
                  className={project.description.length > 0 ? 'border-t border-line pt-8' : undefined}
                >
                  <h2 id="project-highlights-heading" className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">
                    Principais entregas & decisões técnicas
                  </h2>
                  <ul className="mt-3.5 space-y-3 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.reflection.length > 0 && (
                <section id="aprendizados" tabIndex={-1} aria-labelledby="project-reflection-heading" className="border-t border-line pt-8">
                  <h2 id="project-reflection-heading" className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">
                    O que aprendi
                  </h2>
                  <div className="mt-3.5 space-y-4 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {project.reflection.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside aria-label="Informações e links do projeto" className="space-y-6 rounded-tile bg-panel p-6 shadow-[0_1px_4px_rgb(0_0_0/0.06)] lg:sticky lg:top-24">
              {tocIds.length > 1 && (
                <nav aria-labelledby="project-toc-heading" className="hidden border-b border-line pb-5 lg:block">
                  <h2 id="project-toc-heading" className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">
                    Nesta página
                  </h2>
                  <ol className="mt-2.5 space-y-0.5 border-l border-line">
                    {tocIds.map((id) => {
                      const isActive = activeSection === id
                      return (
                        <li key={id}>
                          <a
                            href={`#${id}`}
                            aria-current={isActive ? 'location' : undefined}
                            onClick={(event) => {
                              event.preventDefault()
                              scrollToSection(id)
                            }}
                            className={`-ml-px block border-l-2 py-1 pl-3.5 text-sm transition-colors duration-200 ${
                              isActive
                                ? 'border-accent font-bold text-ink'
                                : 'border-transparent font-medium text-ink-soft hover:text-ink'
                            }`}
                          >
                            {TOC_LABELS[id]}
                          </a>
                        </li>
                      )
                    })}
                  </ol>
                </nav>
              )}

              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {project.context && (
                  <div>
                    <dt className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">Contexto</dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink">{project.context}</dd>
                  </div>
                )}
                {project.role && (
                  <div>
                    <dt className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">Meu papel</dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink">{project.role}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">Categoria</dt>
                  <dd className="mt-0.5 text-sm font-medium text-ink">
                    {categoryLabel} · {project.tipo}
                  </dd>
                </div>
                {project.year && (
                  <div>
                    <dt className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">Ano</dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink">{project.year}</dd>
                  </div>
                )}
              </dl>

              {(project.linkProjeto || project.linkCodigo) && (
                <div className="flex flex-col gap-2.5 border-t border-line pt-5">
                  {project.linkProjeto && (
                    <ExternalLink
                      href={project.linkProjeto}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-bold tracking-wide text-white shadow-soft transition-[background-color,box-shadow] duration-200 ease-out hover:bg-ink/85 hover:shadow-[0_4px_12px_rgb(0_0_0/0.18)]"
                    >
                      Ver projeto
                      <ExternalIcon className="size-3.5" />
                    </ExternalLink>
                  )}
                  {project.linkCodigo && (
                    <ExternalLink
                      href={project.linkCodigo}
                      className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide transition-[background-color,color,box-shadow,border-color] duration-200 ease-out ${
                        project.linkProjeto
                          ? 'bg-page text-ink hover:bg-bubble/70'
                          : 'bg-ink text-white shadow-soft hover:bg-ink/90'
                      }`}
                    >
                      Ver código
                      <ExternalIcon className="size-3.5" />
                    </ExternalLink>
                  )}
                </div>
              )}

              {relatedVersions.length > 0 && (
                <nav aria-labelledby="project-related-heading" className="border-t border-line pt-5">
                  <h2 id="project-related-heading" className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">
                    Veja também
                  </h2>
                  <ul className="mt-2.5 space-y-2">
                    {relatedVersions.map((item) => (
                      <li key={item.id}>
                        <a
                          href={getProjectHref(item.id)}
                          onClick={handleSpaLinkClick}
                          className="group flex items-center justify-between gap-3 rounded-[10px] bg-page px-4 py-3 transition-colors hover:bg-bubble/70"
                        >
                          <span className="min-w-0">
                            <span className="block text-xs font-medium text-ink-muted">
                              {item.format ? `${sectionLabels[item.categoria]} · ${item.format}` : sectionLabels[item.categoria]}
                            </span>
                            <span className="block text-sm font-bold text-ink">{item.title}</span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-ink transition-transform duration-200 group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </aside>
          </div>
        </article>

        {/* Navegação inferior: próximo projeto em destaque + anterior / voltar à lista */}
        <nav
          aria-label="Navegação entre projetos"
          className="grid grid-cols-1 gap-4 border-t border-line pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-stretch"
        >
          <div className="order-2 flex flex-col justify-center gap-3 md:order-1">
            {prev && (
              <a
                href={getProjectHref(prev.id)}
                onClick={handleSpaLinkClick}
                className="group flex min-w-0 items-center gap-3 text-xs font-medium text-ink-soft transition-colors hover:text-ink"
              >
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-panel text-ink shadow-[0_1px_4px_rgb(0_0_0/0.08)] transition-transform duration-200 group-hover:-translate-x-0.5"
                >
                  ←
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] tracking-[0.08em] text-ink-muted uppercase">Anterior</span>
                  <span className="block truncate">{prev.title}</span>
                </span>
              </a>
            )}
            <a
              href={sectionHref}
              onClick={handleSpaLinkClick}
              className="inline-flex h-11 w-fit items-center justify-center rounded-full bg-panel px-6 text-xs font-bold text-ink shadow-[0_1px_4px_rgb(0_0_0/0.06)] transition-colors duration-200 hover:bg-bubble/70"
            >
              Voltar à lista
            </a>
          </div>

          {next && (
            <a
              href={getProjectHref(next.id)}
              onClick={handleSpaLinkClick}
              className="group order-1 grid overflow-hidden rounded-tile bg-panel shadow-[0_2px_10px_rgb(0_0_0/0.06)] transition-shadow duration-200 hover:shadow-[0_6px_20px_rgb(0_0_0/0.1)] sm:grid-cols-[minmax(0,240px)_1fr] md:order-2"
            >
              <span className="block aspect-[1200/543] overflow-hidden bg-placeholder sm:aspect-auto sm:h-full">
                {next.image ? (
                  <img
                    src={next.image}
                    srcSet={getProjectImageSrcSet(next.image)}
                    sizes="(max-width: 640px) calc(100vw - 2rem), 240px"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="block size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <PlaceholderImage label="" className="size-full" />
                )}
              </span>
              <span className="flex min-w-0 flex-col justify-center gap-1.5 p-5 sm:p-6">
                <span className="text-xs font-bold tracking-[0.08em] text-accent-ink uppercase">Próximo projeto</span>
                <span className="flex items-center justify-between gap-4">
                  <span className="min-w-0 text-lg leading-snug font-bold text-ink sm:text-xl">{next.title}</span>
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
                {next.format && (
                  <span className="text-xs font-medium text-ink-muted">
                    {sectionLabels[next.categoria]} · {next.format}
                  </span>
                )}
              </span>
            </a>
          )}
        </nav>
      </Container>
    </div>
  )
}
