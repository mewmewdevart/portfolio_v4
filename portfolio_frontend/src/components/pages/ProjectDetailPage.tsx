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
  const desktopScreen = project.tabletImage
    ? { src: project.tabletImage, alt: project.tabletImageLabel ?? project.title }
    : project.image
      ? { src: project.image, alt: project.imageLabel ?? project.title }
      : null
  const mobileScreen = project.mobileImage
    ? { src: project.mobileImage, alt: project.mobileImageLabel ?? project.title, isPlaceholder: false }
    : { src: PLACEHOLDER_SRC, alt: '', isPlaceholder: true }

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

        {/* Vitrine em máscaras de dispositivos móveis (Tablet atrás + Smartphone à frente) */}
        <div className="bg-bubble py-8 sm:py-12">
          <Container width="wide">
            <div className="relative mx-auto max-w-[960px] sm:pr-14 md:pr-24">
              {/* Tablet (imagem atrás da máscara) */}
              <figure className="relative z-0 mx-auto w-full max-w-[780px]">
                <div className="absolute inset-x-[3.3%] inset-y-[4.1%] z-0 overflow-hidden rounded-[12px] bg-white">
                  {desktopScreen ? (
                    <img
                      src={desktopScreen.src}
                      alt={desktopScreen.alt}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="block size-full object-contain object-center"
                    />
                  ) : (
                    <div className="flex size-full flex-col justify-between bg-gradient-to-br from-page via-panel to-accent-soft/45 p-5 sm:p-10">
                      <div className="flex items-center justify-between gap-4">
                        <span className="rounded-full border border-line bg-panel px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-ink-soft uppercase sm:text-[11px]">
                          {project.context ?? categoryLabel}
                        </span>
                        <span className="font-script text-xl font-semibold text-ink sm:text-3xl">
                          {siteConfig.shortName}
                          <span className="text-accent">.</span>
                        </span>
                      </div>
                      <div className="max-w-[540px]">
                        <p className="text-base leading-snug font-bold text-ink sm:text-2xl">{project.title}</p>
                        <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-ink-soft sm:text-sm">{project.subtitle}</p>
                      </div>
                    </div>
                  )}
                </div>
                <img
                  src="/images/devices/tablet-frame.webp"
                  alt=""
                  aria-hidden="true"
                  width={1024}
                  height={784}
                  className="pointer-events-none relative z-10 block h-auto w-full select-none"
                />
              </figure>

              {/* Smartphone (imagem atrás da máscara, sobreposto à frente no canto direito) */}
              <figure
                aria-hidden={mobileScreen.isPlaceholder || undefined}
                className="relative z-20 mx-auto mt-6 w-[180px] sm:absolute sm:right-2 sm:-bottom-3 sm:mt-0 sm:w-[205px] md:right-4 md:w-[230px]"
              >
                <div className="absolute inset-x-[6.9%] top-[4.3%] bottom-[5.3%] z-0 overflow-hidden rounded-[14px] bg-white">
                  <img
                    src={mobileScreen.src}
                    alt={mobileScreen.alt}
                    loading="eager"
                    decoding="async"
                    className="block size-full object-cover object-top"
                  />
                </div>
                <img
                  src="/images/devices/phone-frame.webp"
                  alt=""
                  aria-hidden="true"
                  width={290}
                  height={605}
                  className="pointer-events-none relative z-10 block h-auto w-full drop-shadow-lg select-none"
                />
              </figure>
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
