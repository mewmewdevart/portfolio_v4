import { useEffect, useRef } from 'react'
import { getProjectById, getRelatedProjects, sectionLabels } from '../../data/content'
import { siteConfig } from '../../data/site'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { Container } from '../ui/Container'
import { ExternalIcon, ExternalLink } from '../ui/ExternalLink'
import { ShowcaseCard } from '../ui/ShowcaseCard'

interface ProjectDetailPageProps {
  projectId: string
}

const DEFAULT_DOCUMENT_TITLE = `${siteConfig.name} · ${siteConfig.role} & Web Designer`
const PLACEHOLDER_SRC = '/images/placeholder.svg'

const SATELLITE_SLOTS = [
  {
    key: 'bottom-right',
    desktopClass: 'sm:bottom-10 sm:right-[2%] sm:z-20 sm:w-[34%] aspect-[4/3]',
    mobileClass: 'aspect-[4/3]',
  },
  {
    key: 'top-left',
    desktopClass: 'sm:top-1 sm:left-0 sm:z-20 sm:w-[23%] aspect-[3/2]',
    mobileClass: 'aspect-[3/2]',
  },
  {
    key: 'bottom-left',
    desktopClass: 'sm:bottom-0 sm:left-[5%] sm:z-20 sm:w-[15%] aspect-[6/5]',
    mobileClass: 'aspect-[6/5]',
  },
] as const

/** Blog-style project detail page sharing the portfolio's Header, Footer, and visual tokens. */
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
      <section className="bg-panel pt-[120px] pb-24">
        <Container width="narrow" className="max-w-[740px] text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-ink-muted uppercase">404 · Projeto</p>
          <h1 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">Projeto não encontrado</h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            O identificador informado não corresponde a nenhum item publicado no portfólio.
          </p>
          <a
            href="#web"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-bold text-white shadow-soft transition-transform duration-300 hover:scale-105 hover:bg-ink/90"
          >
            <span aria-hidden="true">←</span>
            Voltar para os projetos
          </a>
        </Container>
      </section>
    )
  }

  const relatedProjects = getRelatedProjects(project)
  const categoryLabel = sectionLabels[project.categoria]
  const backHref = `#${project.categoria}`
  const galleryItems = project.gallery.slice(0, 6)
  const mainImage = galleryItems[0] ?? (project.image ? { src: project.image, alt: project.imageLabel ?? project.title } : null)
  const satelliteItems = SATELLITE_SLOTS.map((slot, index) => {
    const entry = galleryItems[index + 1]
    return {
      ...slot,
      src: entry?.src ?? PLACEHOLDER_SRC,
      alt: entry?.alt ?? '',
      isPlaceholder: !entry,
    }
  })
  const extraImage = galleryItems[5]

  return (
    <div ref={scope}>
      {/* Cabeçalho editorial do projeto */}
      <article aria-labelledby="project-detail-title">
        <header className="bg-panel pt-[96px] pb-12 sm:pt-[116px] sm:pb-16">
          <Container width="narrow" className="max-w-[760px]">
            <a
              href={backHref}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-ink-soft uppercase transition-colors hover:text-ink"
            >
              <span aria-hidden="true">←</span>
              Voltar para {categoryLabel}
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-accent-soft px-3 py-1 font-bold tracking-[0.08em] text-ink uppercase">
                {categoryLabel}
              </span>
              {project.context && <span className="font-medium text-ink-soft">{project.context}</span>}
              {project.year && (
                <>
                  <span aria-hidden="true" className="text-ink-muted">
                    ·
                  </span>
                  <span className="text-ink-muted">{project.year}</span>
                </>
              )}
            </div>

            <h1 id="project-detail-title" className="mt-4 text-2xl leading-tight font-bold tracking-tight text-ink sm:text-4xl">
              {project.title}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">{project.subtitle}</p>

            {(project.linkProjeto || project.linkCodigo) && (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.linkProjeto && (
                  <ExternalLink
                    href={project.linkProjeto}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-xs font-bold tracking-wider text-white shadow-soft transition-all duration-300 hover:scale-105 hover:bg-ink/90 sm:text-sm"
                  >
                    Ver projeto rodando
                    <ExternalIcon className="size-3.5" />
                  </ExternalLink>
                )}
                {project.linkCodigo && (
                  <ExternalLink
                    href={project.linkCodigo}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold tracking-wider transition-all duration-300 hover:scale-105 sm:text-sm ${
                      project.linkProjeto
                        ? 'border border-line bg-page text-ink hover:border-ink/40'
                        : 'bg-ink text-white shadow-soft hover:bg-ink/90'
                    }`}
                  >
                    Ver código
                    <ExternalIcon className="size-3.5" />
                  </ExternalLink>
                )}
              </div>
            )}
          </Container>
        </header>

        {/* Moodboard em colagem com tela principal ao centro e placeholders ao redor */}
        <div className="bg-bubble py-8">
          <Container width="wide">
            <div className="relative mx-auto max-w-[1280px] sm:py-6">
              {/* Satélites sobrepostos no desktop/tablet */}
              {satelliteItems.map((slot) => (
                <figure
                  key={slot.key}
                  aria-hidden={slot.isPlaceholder || undefined}
                  className={`hidden overflow-hidden rounded-tile border-[6px] border-white bg-white sm:absolute sm:block md:border-[8px] ${slot.desktopClass}`}
                >
                  <img
                    src={slot.src}
                    alt={slot.alt}
                    loading="lazy"
                    decoding="async"
                    className="block size-full object-cover"
                  />
                </figure>
              ))}

              {/* Tela principal centralizada sem cortes */}
              <figure className="relative z-10 mx-auto w-full overflow-hidden rounded-card border-[6px] border-white bg-white sm:w-[68%] sm:border-[10px] md:w-[66%]">
                {mainImage ? (
                  <img
                    src={mainImage.src}
                    alt={mainImage.alt}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                ) : (
                  <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-page via-panel to-accent-soft/45 p-6 sm:p-10">
                    <div className="flex items-center justify-between gap-4">
                      <span className="rounded-full border border-line bg-panel px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-ink-soft uppercase">
                        {project.context ?? categoryLabel}
                      </span>
                      <span className="font-script text-2xl font-semibold text-ink sm:text-3xl">
                        {siteConfig.shortName}
                        <span className="text-accent">.</span>
                      </span>
                    </div>
                    <div className="max-w-[620px]">
                      <p className="text-xl leading-snug font-bold text-ink sm:text-3xl">{project.title}</p>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-soft sm:text-sm">{project.subtitle}</p>
                    </div>
                  </div>
                )}
              </figure>

              {/* 6ª imagem opcional caso o projeto tenha 6 capturas */}
              {extraImage && (
                <figure className="hidden overflow-hidden rounded-tile border-[6px] border-white bg-white sm:absolute sm:bottom-2 sm:left-[38%] sm:z-20 sm:block sm:w-[22%] md:border-[8px]">
                  <img src={extraImage.src} alt={extraImage.alt} loading="lazy" decoding="async" className="block h-auto w-full" />
                </figure>
              )}

              {/* Grade compacta das miniaturas no mobile */}
              <div className="mt-4 grid grid-cols-3 items-start gap-3 sm:hidden">
                {satelliteItems.map((slot) => (
                  <figure
                    key={`mobile-${slot.key}`}
                    aria-hidden={slot.isPlaceholder || undefined}
                    className={`overflow-hidden rounded-tile border-[5px] border-white bg-white ${slot.mobileClass}`}
                  >
                    <img
                      src={slot.src}
                      alt={slot.alt}
                      loading="lazy"
                      decoding="async"
                      className="block size-full object-cover"
                    />
                  </figure>
                ))}
              </div>
            </div>
          </Container>
        </div>

        {/* Corpo editorial com detalhes e stack */}
        <div className="bg-panel py-12 sm:py-16">
          <Container width="narrow" className="max-w-[760px]">
            <div className="space-y-10">
              {project.description.length > 0 && (
                <section data-reveal aria-labelledby="project-overview-heading">
                  <h2 id="project-overview-heading" className="text-xs font-bold tracking-[0.2em] text-ink-muted uppercase">
                    Sobre o projeto
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {project.description.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              )}

              {project.highlights.length > 0 && (
                <section data-reveal aria-labelledby="project-highlights-heading" className="border-t border-line pt-8">
                  <h2 id="project-highlights-heading" className="text-xs font-bold tracking-[0.2em] text-ink-muted uppercase">
                    Principais entregas & decisões técnicas
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.skills.length > 0 && (
                <section data-reveal aria-labelledby="project-skills-heading" className="border-t border-line pt-8">
                  <h2 id="project-skills-heading" className="text-xs font-bold tracking-[0.2em] text-ink-muted uppercase">
                    Tecnologias & competências
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.skills.map((skill) => (
                      <li key={skill} className="rounded-full border border-line bg-page px-3.5 py-1.5 text-xs font-medium text-ink">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </Container>
        </div>
      </article>

      {/* Mais projetos da mesma categoria */}
      {relatedProjects.length > 0 && (
        <section aria-labelledby="related-projects-heading" className="bg-page py-14 sm:py-20">
          <Container>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] text-ink-muted uppercase">Continue explorando</p>
                <h2 id="related-projects-heading" className="mt-1 text-xl font-bold text-ink sm:text-2xl">
                  Mais em {categoryLabel}
                </h2>
              </div>
              <a
                href={backHref}
                className="text-xs font-bold tracking-[0.14em] text-ink uppercase transition-colors hover:text-accent"
              >
                Ver todos →
              </a>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {relatedProjects.map((item) => (
                <li key={item.id} data-reveal>
                  <ShowcaseCard
                    id={item.id}
                    title={item.title}
                    externalUrl={item.linkProjeto || item.linkCodigo}
                    image={item.image}
                    imageLabel={item.imageLabel ?? item.title}
                    meta={item.caption}
                  />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </div>
  )
}
