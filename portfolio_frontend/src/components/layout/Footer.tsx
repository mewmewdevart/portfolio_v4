import { siteConfig } from '../../data/site'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'
import { SocialLinks } from '../ui/SocialLinks'
import { TileField } from '../ui/TileField'

/** Contact footer flanked by decorative tile fields. */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contato" aria-labelledby="contact-title" className="relative overflow-hidden bg-panel py-16 sm:py-24">
      <Container className="relative lg:grid lg:grid-cols-[minmax(0,300px)_1fr_minmax(0,300px)] lg:items-center lg:gap-8">
        <TileField side="left" rows={3} minWidth={1024} variantOffset={2} className="hidden lg:col-start-1 lg:row-start-1 lg:block" />

        <div className="mx-auto flex max-w-[400px] flex-col items-center gap-6 px-6 text-center lg:col-start-2 lg:row-start-1">
          <h2 id="contact-title" className="sr-only">
            Contato
          </h2>
          <SocialLinks />
          <ButtonLink href={`mailto:${siteConfig.email}`} size="md">
            Fale comigo
          </ButtonLink>
          <p className="mt-6 text-xs leading-relaxed text-ink-soft">
            {siteConfig.name} · {siteConfig.role}
            <br />
            {siteConfig.location}
          </p>
          <p className="text-xs text-ink-muted">
            © {currentYear} {siteConfig.shortName}. Todos os direitos reservados.
          </p>
        </div>

        <TileField side="right" rows={3} minWidth={1024} variantOffset={8} className="hidden lg:col-start-3 lg:row-start-1 lg:block" />
      </Container>
    </footer>
  )
}
