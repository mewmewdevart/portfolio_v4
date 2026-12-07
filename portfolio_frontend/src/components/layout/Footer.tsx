import { siteConfig } from '../../data/site'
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
    <footer id="contato" aria-labelledby="contact-title" className="relative overflow-hidden bg-panel py-[72px] sm:py-[100px]">
      <Container className="relative lg:grid lg:grid-cols-[minmax(0,324px)_1fr_minmax(0,324px)] lg:items-center lg:gap-8">
        <TileField side="left" rows={3} className="hidden lg:block" />

        <div className="mx-auto flex max-w-[400px] flex-col items-center gap-6 px-6 text-center">
          <h2 id="contact-title" className="sr-only">
            Contato
          </h2>
          <SocialLinks />
          <a
            href={`mailto:${siteConfig.email}`}
            className="rounded-full bg-ink px-8 py-3 text-[15px] font-extrabold tracking-wider text-white shadow-soft transition-transform hover:scale-105"
          >
            Fale comigo
          </a>
          <p className="mt-8 text-[10px] leading-relaxed text-ink-soft">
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
