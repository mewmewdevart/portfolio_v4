import { useEffect, useRef } from 'react'
import { getAdjacentProjects, getProjectById, sectionBreadcrumbLabels, sectionLabels } from '../../data/content'
import { siteConfig } from '../../data/site'
import { getProjectHref, getSectionHref } from '../../hooks/useProjectRoute'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { Container } from '../ui/Container'
import { ExternalIcon, ExternalLink } from '../ui/ExternalLink'
import { PlaceholderImage } from '../ui/PlaceholderImage'

interface ProjectDetailPageProps {
  projectId: string
}

const DEFAULT_DOCUMENT_TITLE = `${siteConfig.name} · ${siteConfig.role} & Web Designer`

/** Minimalist, focused project detail page inspired by editorial case-study layouts. */
export function ProjectDetailPage({ projectId }: ProjectDetailPageProps) {
  const scope = useRef<HTMLDivElement>(null)
  const project = getProjectById(projectId)
  useScrollReveal(scope)

  useEffect(() => {
    document.title = project ? `${project.title} · ${siteConfig.shortName}` : `Projeto não encontrado · ${siteConfig.shortName}`
    return () => {
      document.title = DEFAULT_DOCUMENT_TITLE
    }
  }, [project])

  if (!project) {
    return (
      <section className="bg-page pt-[120px] pb-24">
        <Container width="narrow" className="max-w-[740px] text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-ink-muted uppercase">404 · Projeto</p>
          <h1 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">Projeto não encontrado</h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            O identificador informado não corresponde a nenhum item publicado no portfólio.
          </p>
          <a
            href="#web"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-7 text-sm font-bold tracking-wider text-white shadow-soft transition-all duration-300 hover:scale-105 hover:bg-ink/90"
          >
            <span aria-hidden="true">←</span>
            Voltar para os projetos
          </a>
        </Container>
      </section>
    )
  }

  const categoryLabel = sectionLabels[project.categoria]
  const breadcrumbSectionLabel = sectionBreadcrumbLabels[project.categoria]
  const sectionHref = getSectionHref(project.categoria)
  const { prev, next } = getAdjacentProjects(project.id)
  const heroImageSrc = project.image || project.tabletImage
  const heroImageAlt = project.imageLabel || project.tabletImageLabel || project.title

  return (
    <div ref={scope} className="bg-page pt-[90px] pb-20 sm:pt-[104px] sm:pb-24">
      <Container width="narrow" className="grid gap-y-8 sm:gap-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-soft">
            <li>
              <a href="#inicio" className="transition-colors hover:text-ink">
                Início
              </a>
            </li>
            <li aria-hidden="true" className="text-ink-muted">
              /
            </li>
            <li>
              <a href={sectionHref} className="transition-colors hover:text-ink">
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
          {/* Imagem única em destaque */}
          <figure className="overflow-hidden rounded-tile bg-panel shadow-[0_2px_10px_rgb(0_0_0/0.06)]">
            <div className="aspect-[1200/630] w-full overflow-hidden bg-placeholder">
              <PlaceholderImage
                src={heroImageSrc}
                label={heroImageAlt}
                loading="eager"
                fetchPriority="high"
                className="size-full object-cover"
              />
            </div>
          </figure>

          {/* Cabeçalho, badges, metadados e CTAs */}
          <header className="space-y-5">
            <div>
              <p className="text-xs font-bold tracking-[0.08em] text-ink-muted uppercase">{categoryLabel}</p>
              <h1 id="project-detail-title" className="mt-1.5 text-2xl leading-tight font-bold tracking-tight text-ink sm:text-3xl">
                {project.title}
              </h1>
              <p className="mt-2.5 max-w-[780px] text-sm leading-relaxed text-ink-soft sm:text-base">{project.subtitle}</p>
            </div>

            <ul aria-label="Categoria e tecnologias do projeto" className="flex flex-wrap items-center gap-1.5">
              <li className="rounded-[6px] bg-bubble px-2.5 py-1 text-xs font-bold text-ink">{project.tipo}</li>
              {project.skills.map((skill) => (
                <li key={skill} className="rounded-[6px] bg-panel px-2.5 py-1 text-xs font-medium text-ink-soft">
                  {skill}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <dl className="flex flex-wrap gap-x-8 gap-y-3">
                {project.context && (
                  <div>
                    <dt className="text-[10px] font-bold tracking-[0.06em] text-ink-muted uppercase">Contexto</dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink">{project.context}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[10px] font-bold tracking-[0.06em] text-ink-muted uppercase">Categoria</dt>
                  <dd className="mt-0.5 text-sm font-medium text-ink">
                    {categoryLabel} · {project.tipo}
                  </dd>
                </div>
                {project.year && (
                  <div>
                    <dt className="text-[10px] font-bold tracking-[0.06em] text-ink-muted uppercase">Ano</dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink">{project.year}</dd>
                  </div>
                )}
              </dl>

              {(project.linkProjeto || project.linkCodigo) && (
                <div className="flex flex-wrap items-center gap-3">
                  {project.linkProjeto && (
                    <ExternalLink
                      href={project.linkProjeto}
                      className="inline-flex h-10.5 items-center gap-2 rounded-full bg-ink px-7 text-sm font-bold tracking-wide text-white shadow-soft transition-all duration-300 hover:scale-105 hover:bg-ink/90"
                    >
                      Ver projeto
                      <ExternalIcon className="size-3.5" />
                    </ExternalLink>
                  )}
                  {project.linkCodigo && (
                    <ExternalLink
                      href={project.linkCodigo}
                      className={`inline-flex h-10.5 items-center gap-2 rounded-full px-7 text-sm font-bold tracking-wide transition-all duration-300 hover:scale-105 ${
                        project.linkProjeto
                          ? 'bg-panel text-ink shadow-[0_1px_4px_rgb(0_0_0/0.06)] hover:bg-bubble/70'
                          : 'bg-ink text-white shadow-soft hover:bg-ink/90'
                      }`}
                    >
                      Ver código
                      <ExternalIcon className="size-3.5" />
                    </ExternalLink>
                  )}
                </div>
              )}
            </div>
          </header>

          {/* Descrição e decisões técnicas mantidas de forma focada */}
          {(project.description.length > 0 || project.highlights.length > 0) && (
            <div className="max-w-[780px] space-y-8 border-t border-line pt-8">
              {project.description.length > 0 && (
                <section data-reveal aria-labelledby="project-overview-heading">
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

              {project.highlights.length > 0 && (
                <section data-reveal aria-labelledby="project-highlights-heading" className="border-t border-line pt-8">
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
            </div>
          )}
        </article>

        {/* Navegação inferior: anterior / voltar à lista / próximo */}
        <nav
          aria-label="Navegação entre projetos"
          className="grid grid-cols-1 items-center gap-4 border-t border-line pt-8 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
        >
          <div className="min-w-0">
            {prev && (
              <a
                href={getProjectHref(prev.id)}
                className="group inline-flex max-w-full items-center gap-3 text-xs font-medium text-ink-soft transition-colors hover:text-ink"
              >
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-panel text-ink shadow-[0_1px_4px_rgb(0_0_0/0.08)] transition-transform duration-200 group-hover:-translate-x-0.5"
                >
                  ←
                </span>
                <span className="truncate">{prev.title}</span>
              </a>
            )}
          </div>

          <div className="flex justify-center">
            <a
              href={sectionHref}
              className="inline-flex h-9 items-center justify-center rounded-full bg-panel px-6 text-xs font-bold text-ink shadow-[0_1px_4px_rgb(0_0_0/0.06)] transition-all duration-200 hover:scale-105 hover:bg-bubble/70"
            >
              Voltar à lista
            </a>
          </div>

          <div className="flex min-w-0 justify-end">
            {next && (
              <a
                href={getProjectHref(next.id)}
                className="group inline-flex max-w-full items-center justify-end gap-3 text-right text-xs font-medium text-ink-soft transition-colors hover:text-ink"
              >
                <span className="truncate">{next.title}</span>
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-panel text-ink shadow-[0_1px_4px_rgb(0_0_0/0.08)] transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
            )}
          </div>
        </nav>
      </Container>
    </div>
  )
}
