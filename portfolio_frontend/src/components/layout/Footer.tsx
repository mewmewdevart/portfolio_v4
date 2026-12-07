import { siteConfig } from '../../data/site'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'
import { SocialLinks } from '../ui/SocialLinks'
import { TileField } from '../ui/TileField'

/**
 * Footer + contact: a 400px central column flanked by 3-column tile fields
 * inside the shared 1500px container.
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contato" aria-labelledby="contact-title" className="relative overflow-hidden bg-panel py-16 sm:py-24">
      <Container className="relative lg:grid lg:grid-cols-[minmax(0,324px)_1fr_minmax(0,324px)] lg:items-center lg:gap-8">
        <TileField side="left" rows={3} className="hidden lg:block" />

        <div className="mx-auto flex max-w-[400px] flex-col items-center gap-6 px-6 text-center">
          <h2 id="contact-title" className="sr-only">
            Contato
          </h2>
          <SocialLinks />
          <ButtonLink href={`mailto:${siteConfig.email}`} size="md">
            Fale comigo
          </ButtonLink>
          <p className="mt-6 text-[11px] leading-relaxed text-ink-soft">
            Todos os vídeos, imagens e textos deste site
            <br />
            não podem ser reproduzidos sem autorização.
          </p>
          <p className="text-[11px] text-ink-muted">
            © {currentYear} {siteConfig.shortName}.
          </p>
        </div>

        <TileField side="right" rows={3} className="hidden lg:block" />
      </Container>
    </footer>
  )
}
