import { useEffect, useRef, useState } from 'react'
import { getSectionIdForCategory } from '../../data/content'
import { getProjectHref, handleSpaLinkClick } from '../../hooks/useProjectRoute'
import { useI18n } from '../../i18n'
import type { ProjectKind } from '../../types'
import { Container } from '../ui/Container'
import { ExternalIcon, ExternalLink } from '../ui/ExternalLink'
import { InlineMarkdown } from '../ui/InlineMarkdown'
import { getProjectImageSrcSet } from '../../lib/images'
import { PlaceholderImage } from '../ui/PlaceholderImage'
import { ProjectToolIcon } from '../ui/ProjectToolIcon'

const DETAIL_BADGE_CLASSES: Record<ProjectKind, string> = {
  Trabalho: 'bg-ink text-white',
  Desafio: 'bg-bubble text-ink',
  Comunidade: 'bg-secondary-soft text-ink',
  Estudo: 'border border-line bg-panel text-ink-soft',
}

type TocId = 'sobre' | 'desafio' | 'decisoes' | 'telas' | 'entregas' | 'aprendizados'

interface LightboxImage {
  src: string
  alt: string
  titulo?: string
  legenda?: string
}

/** Accessible full-size image lightbox backed by native <dialog>. */
function ProjectImageLightbox({
  image,
  onClose,
  returnFocusTo,
}: {
  image: LightboxImage | null
  onClose: () => void
  returnFocusTo: HTMLElement | null
}) {
  const { t } = useI18n()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!image || !dialog) return

    if (!dialog.open) dialog.showModal()
    closeButtonRef.current?.focus()

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = prevOverflow
      if (dialog.open) dialog.close()
      returnFocusTo?.focus()
    }
  }, [image, returnFocusTo])

  if (!image) return null

  return (
    <dialog
      ref={dialogRef}
      data-no-stamp
      aria-labelledby="project-lightbox-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto max-h-[92vh] w-[calc(100%-2rem)] max-w-5xl overflow-hidden rounded-card border border-line bg-panel p-0 text-ink shadow-raised backdrop:bg-ink/60 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <h2 id="project-lightbox-title" className="text-sm font-bold text-ink sm:text-base">
            {image.titulo || t.projectDetail.lightbox.defaultTitle}
          </h2>
          <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">{image.legenda || image.alt}</p>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={t.projectDetail.lightbox.closeAriaLabel}
          className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-page text-sm font-bold text-ink transition-colors hover:border-ink/25 hover:bg-bubble/70"
        >
          ✕
        </button>
      </div>
      <div className="max-h-[calc(92vh-5.5rem)] overflow-auto bg-page p-3 sm:p-5">
        <img
          src={image.src}
          alt={image.alt}
          className="mx-auto block h-auto max-h-[75vh] w-auto max-w-full rounded-[10px] border border-line/70 bg-panel shadow-card"
        />
      </div>
    </dialog>
  )
}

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
  const { t, getProjectById, getAdjacentProjects } = useI18n()
  const project = getProjectById(projectId)
  const [lightboxState, setLightboxState] = useState<{ image: LightboxImage; trigger: HTMLElement | null } | null>(null)
  const heroImageSrc = project?.image || project?.tabletImage
  const showcaseScreens = project ? project.gallery.filter((item) => item.src !== heroImageSrc) : []
  const problemParagraphs = project
    ? Array.isArray(project.problem)
      ? project.problem
      : project.problem
        ? [project.problem]
        : []
    : []

  const tocIds: TocId[] = project
    ? [
        ...(project.description.length > 0 ? (['sobre'] as const) : []),
        ...(problemParagraphs.length > 0 ? (['desafio'] as const) : []),
        ...(project.decisions.length > 0 ? (['decisoes'] as const) : []),
        ...(showcaseScreens.length > 0 ? (['telas'] as const) : []),
        ...(project.highlights.length > 0 ? (['entregas'] as const) : []),
        ...(project.reflection.length > 0 ? (['aprendizados'] as const) : []),
      ]
    : []
  const activeSection = useActiveSection(tocIds)

  const openLightbox = (image: LightboxImage, trigger: HTMLElement) => {
    setLightboxState({ image, trigger })
  }

  if (!project) {
    return (
      <section className="bg-page pt-[120px] pb-24">
        <Container className="max-w-[740px] text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-ink-muted uppercase">{t.projectDetail.notFoundEyebrow}</p>
          <h1 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">{t.projectDetail.notFoundTitle}</h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            {t.projectDetail.notFoundDescription}
          </p>
          <a
            href="/#desenvolvimento"
            onClick={handleSpaLinkClick}
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-7 text-sm font-bold tracking-wider text-white shadow-raised transition-[background-color,box-shadow,translate] duration-200 ease-out hover:-translate-y-px hover:bg-ink/85 hover:shadow-raised-hover active:translate-y-0"
          >
            <span aria-hidden="true">←</span>
            {t.projectDetail.notFoundBackCta}
          </a>
        </Container>
      </section>
    )
  }

  const sectionId = getSectionIdForCategory(project.categoria)
  const categoryLabel = t.showcase.sectionLabels[project.categoria]
  const sectionTitle = t.showcase.sectionMeta[sectionId].title
  const kindLabel = t.showcase.projectKinds[project.tipo]
  const sectionHref = `/#${sectionId}`
  const { prev, next } = getAdjacentProjects(project.id)
  const relatedVersions = project.relatedIds
    .map((id) => getProjectById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
  const heroImageAlt = project.imageLabel || project.tabletImageLabel || project.title
  const eyebrow = project.format ? `${categoryLabel} · ${project.format}` : categoryLabel

  return (
    <div className="bg-page pt-[90px] pb-20 sm:pt-[104px] sm:pb-24">
      <Container className="grid gap-y-8 sm:gap-y-10">
        {/* Breadcrumb */}
        <nav aria-label={t.projectDetail.breadcrumbLabel}>
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-soft">
            <li>
              <a href="/" onClick={handleSpaLinkClick} className="transition-colors hover:text-ink">
                {t.projectDetail.breadcrumbHome}
              </a>
            </li>
            <li aria-hidden="true" className="text-ink-muted">
              /
            </li>
            <li>
              <a href={sectionHref} onClick={handleSpaLinkClick} className="transition-colors hover:text-ink">
                {sectionTitle}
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
          <figure className="overflow-hidden rounded-tile bg-panel shadow-card">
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

            <ul aria-label={t.projectDetail.categoryAndTechLabel} className="flex flex-wrap items-center gap-1.5 pt-1">
              <li className={`rounded-[6px] px-2.5 py-1 text-xs font-bold ${DETAIL_BADGE_CLASSES[project.tipo]}`}>
                {kindLabel}
              </li>
              {project.awardBadge && (
                <li className="rounded-[6px] bg-secondary-soft px-2.5 py-1 text-xs font-bold text-ink">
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
                aria-label={t.projectDetail.resultsLabel}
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
                    {t.projectDetail.sections.overview}
                  </h2>
                  <div className="mt-3.5 space-y-4 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {project.description.map((paragraph) => (
                      <p key={paragraph}><InlineMarkdown text={paragraph} /></p>
                    ))}
                  </div>
                  {project.toolGroups.length > 0 && (
                    <div className="mt-6 space-y-4 rounded-tile bg-panel p-5 shadow-card">
                      <h3 className="text-xs font-bold tracking-[0.12em] text-ink-muted uppercase">
                        {t.projectDetail.sections.toolsUsed}
                      </h3>
                      <div className="space-y-4">
                        {project.toolGroups.map((group) => (
                          <div key={group.grupo} className="space-y-2.5">
                            <p className="text-xs font-semibold text-ink-soft">{group.grupo}</p>
                            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                              {group.itens.map((tool) => (
                                <li
                                  key={`${group.grupo}-${tool.nome}`}
                                  className="flex items-center gap-3 rounded-[10px] bg-page px-3.5 py-2.5"
                                >
                                  <span className="grid size-9 shrink-0 place-items-center rounded-[8px] bg-panel text-primary-text shadow-xs">
                                    <ProjectToolIcon icon={tool.icone} className="size-[18px]" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-xs font-bold text-ink">{tool.nome}</span>
                                    {tool.detalhe && (
                                      <span className="block truncate text-[11px] leading-snug text-ink-muted">
                                        {tool.detalhe}
                                      </span>
                                    )}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )}

              {problemParagraphs.length > 0 && (
                <section id="desafio" tabIndex={-1} aria-labelledby="project-problem-heading" className="border-t border-line pt-8">
                  <h2 id="project-problem-heading" className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">
                    {t.projectDetail.sections.problem}
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed font-medium text-ink sm:text-lg"><InlineMarkdown text={problemParagraphs[0]} /></p>
                  {problemParagraphs.length > 1 && (
                    <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-ink-soft sm:text-[15px]">
                      {problemParagraphs.slice(1).map((paragraph) => (
                        <p key={paragraph}><InlineMarkdown text={paragraph} /></p>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {project.decisions.length > 0 && (
                <section id="decisoes" tabIndex={-1} aria-labelledby="project-decisions-heading" className="border-t border-line pt-8">
                  <h2 id="project-decisions-heading" className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">
                    {t.projectDetail.sections.decisions}
                  </h2>
                  <ol className="mt-3.5 space-y-4">
                    {project.decisions.map((decision, index) => (
                      <li key={decision.titulo} className="rounded-tile bg-panel p-5 shadow-card">
                        <h3 className="flex items-baseline gap-2.5 text-[15px] leading-snug font-bold text-ink sm:text-base">
                          <span aria-hidden="true" className="text-xs font-bold text-primary-text tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          {decision.titulo}
                        </h3>
                        {decision.contexto && <p className="mt-2 text-sm leading-relaxed text-ink-soft"><InlineMarkdown text={decision.contexto} /></p>}
                        {decision.alternativas && decision.alternativas.length > 0 && (
                          <div className="mt-3">
                            <p className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">{t.projectDetail.sections.considered}</p>
                            <ul className="mt-1.5 space-y-1.5 text-sm leading-relaxed text-ink-soft">
                              {decision.alternativas.map((option) => (
                                <li key={option} className="flex items-start gap-2.5">
                                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-line" />
                                  <span><InlineMarkdown text={option} /></span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div className="mt-3 rounded-[10px] bg-page px-4 py-3">
                          <p className="text-xs font-bold tracking-[0.04em] text-primary-text uppercase">{t.projectDetail.sections.choice}</p>
                          <p className="mt-1 text-sm leading-relaxed text-ink"><InlineMarkdown text={decision.escolha} /></p>
                        </div>
                        {decision.imagem && (
                          <figure className="mt-4">
                            <button
                              type="button"
                              onClick={(event) =>
                                openLightbox(
                                  {
                                    src: decision.imagem!.src,
                                    alt: decision.imagem!.alt,
                                    titulo: decision.titulo,
                                    legenda: decision.imagem!.legenda,
                                  },
                                  event.currentTarget,
                                )
                              }
                              aria-label={t.projectDetail.lightbox.zoomImageAria(decision.imagem.alt)}
                              className="group block w-full overflow-hidden rounded-[10px] border border-line/80 bg-page text-left transition-shadow duration-200 hover:shadow-card"
                            >
                              <img
                                src={decision.imagem.src}
                                alt={decision.imagem.alt}
                                loading="lazy"
                                decoding="async"
                                className="block h-auto w-full transition-transform duration-300 ease-out group-hover:scale-[1.01]"
                              />
                            </button>
                            <figcaption className="mt-2 flex items-start justify-between gap-3 text-xs leading-relaxed text-ink-muted">
                              <span>{decision.imagem.legenda || decision.imagem.alt}</span>
                            </figcaption>
                          </figure>
                        )}
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {showcaseScreens.length > 0 && (
                <section id="telas" tabIndex={-1} aria-labelledby="project-screens-heading" className="border-t border-line pt-8">
                  <h2 id="project-screens-heading" className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">
                    {t.projectDetail.sections.screens}
                  </h2>
                  <div
                    className={`mt-3.5 grid grid-cols-1 gap-4 ${
                      showcaseScreens.length > 1 ? 'sm:grid-cols-2' : ''
                    }`}
                  >
                    {showcaseScreens.map((screen) => (
                      <figure key={screen.src} className="flex flex-col rounded-tile bg-panel p-3.5 shadow-card">
                        <button
                          type="button"
                          onClick={(event) =>
                            openLightbox(
                              {
                                src: screen.src,
                                alt: screen.alt,
                                titulo: screen.titulo,
                                legenda: screen.legenda,
                              },
                              event.currentTarget,
                            )
                          }
                          aria-label={t.projectDetail.lightbox.zoomImageAria(screen.titulo || screen.alt)}
                          className="group relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-line/80 bg-page text-left"
                        >
                          <img
                            src={screen.src}
                            alt={screen.alt}
                            loading="lazy"
                            decoding="async"
                            className="block size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                          />
                        </button>
                        <figcaption className="mt-3 flex flex-1 flex-col justify-between gap-1.5 px-1">
                          <div>
                            {screen.titulo && <p className="text-sm leading-snug font-bold text-ink">{screen.titulo}</p>}
                            <p className={`${screen.titulo ? 'mt-1' : ''} text-xs leading-relaxed text-ink-soft`}>
                              {screen.legenda || screen.alt}
                            </p>
                          </div>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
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
                    {t.projectDetail.sections.highlights}
                  </h2>
                  <ul className="mt-3.5 space-y-3 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span><InlineMarkdown text={highlight} /></span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.reflection.length > 0 && (
                <section id="aprendizados" tabIndex={-1} aria-labelledby="project-reflection-heading" className="border-t border-line pt-8">
                  <h2 id="project-reflection-heading" className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">
                    {t.projectDetail.sections.reflection}
                  </h2>
                  <div className="mt-3.5 space-y-4 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {project.reflection.map((paragraph) => (
                      <p key={paragraph}><InlineMarkdown text={paragraph} /></p>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside aria-label={t.projectDetail.meta.asideLabel} className="space-y-6 rounded-tile bg-panel p-6 shadow-card lg:sticky lg:top-24">
              {tocIds.length > 1 && (
                <nav aria-labelledby="project-toc-heading" className="hidden border-b border-line pb-5 lg:block">
                  <h2 id="project-toc-heading" className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">
                    {t.projectDetail.toc.heading}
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
                                ? 'border-primary font-bold text-ink'
                                : 'border-transparent font-medium text-ink-soft hover:text-ink'
                            }`}
                          >
                            {t.projectDetail.toc[id]}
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
                    <dt className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">{t.projectDetail.meta.context}</dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink">{project.context}</dd>
                  </div>
                )}
                {project.role && (
                  <div>
                    <dt className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">{t.projectDetail.meta.role}</dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink">{project.role}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">{t.projectDetail.meta.category}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-ink">
                    {categoryLabel} · {kindLabel}
                  </dd>
                </div>
                {project.year && (
                  <div>
                    <dt className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">{t.projectDetail.meta.year}</dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink">{project.year}</dd>
                  </div>
                )}
              </dl>

              {(project.linkProjeto || project.linkCodigo) && (
                <div className="flex flex-col gap-2.5 border-t border-line pt-5">
                  {project.linkProjeto && (
                    <ExternalLink
                      href={project.linkProjeto}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-bold tracking-wide text-white shadow-raised transition-[background-color,box-shadow] duration-200 ease-out hover:bg-ink/85 hover:shadow-raised-hover"
                    >
                      {t.projectDetail.meta.viewProject}
                      <ExternalIcon className="size-3.5" />
                    </ExternalLink>
                  )}
                  {project.linkCodigo && (
                    <ExternalLink
                      href={project.linkCodigo}
                      className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide transition-[background-color,color,box-shadow,border-color] duration-200 ease-out ${
                        project.linkProjeto
                          ? 'bg-page text-ink hover:bg-bubble/70'
                          : 'bg-ink text-white shadow-raised hover:bg-ink/90'
                      }`}
                    >
                      {t.projectDetail.meta.viewCode}
                      <ExternalIcon className="size-3.5" />
                    </ExternalLink>
                  )}
                </div>
              )}

              {project.extraLinks.length > 0 && (
                <div className="border-t border-line pt-5">
                  <h2 className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">{t.projectDetail.meta.extraLinks}</h2>
                  <ul className="mt-2.5 space-y-2">
                    {project.extraLinks.map((extra) => (
                      <li key={extra.url}>
                        <ExternalLink
                          href={extra.url}
                          className="flex items-center justify-between gap-2 rounded-[10px] bg-page px-4 py-2.5 text-xs font-bold text-ink transition-colors hover:bg-bubble/70"
                        >
                          <span className="min-w-0 truncate">{extra.label}</span>
                          <ExternalIcon className="size-3 shrink-0 text-ink-soft" />
                        </ExternalLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedVersions.length > 0 && (
                <nav aria-labelledby="project-related-heading" className="border-t border-line pt-5">
                  <h2 id="project-related-heading" className="text-xs font-bold tracking-[0.04em] text-ink-muted uppercase">
                    {t.projectDetail.meta.seeAlso}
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
                              {item.format
                                ? `${t.showcase.sectionLabels[item.categoria]} · ${item.format}`
                                : t.showcase.sectionLabels[item.categoria]}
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
          aria-label={t.projectDetail.pager.navLabel}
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
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-panel text-ink shadow-xs transition-transform duration-200 group-hover:-translate-x-0.5"
                >
                  ←
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] tracking-[0.08em] text-ink-muted uppercase">{t.projectDetail.pager.previous}</span>
                  <span className="block truncate">{prev.title}</span>
                </span>
              </a>
            )}
            <a
              href={sectionHref}
              onClick={handleSpaLinkClick}
              className="inline-flex h-11 w-fit items-center justify-center rounded-full bg-panel px-6 text-xs font-bold text-ink shadow-xs transition-colors duration-200 hover:bg-bubble/70"
            >
              {t.projectDetail.pager.backToSection(sectionTitle)}
            </a>
          </div>

          {next && (
            <a
              href={getProjectHref(next.id)}
              onClick={handleSpaLinkClick}
              className="group order-1 grid overflow-hidden rounded-tile bg-panel shadow-card transition-shadow duration-200 hover:shadow-card-hover sm:grid-cols-[minmax(0,240px)_1fr] md:order-2"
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
                <span className="text-xs font-bold tracking-[0.08em] text-primary-text uppercase">{t.projectDetail.pager.nextProject}</span>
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
                    {t.showcase.sectionLabels[next.categoria]} · {next.format}
                  </span>
                )}
              </span>
            </a>
          )}
        </nav>
      </Container>
      <ProjectImageLightbox
        image={lightboxState?.image ?? null}
        returnFocusTo={lightboxState?.trigger ?? null}
        onClose={() => setLightboxState(null)}
      />
    </div>
  )
}
