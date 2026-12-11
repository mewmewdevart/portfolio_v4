import { siteConfig } from '../../data/site'
import { Container } from '../ui/Container'
import { SocialLinks } from '../ui/SocialLinks'
import { TileField } from '../ui/TileField'

/** Contact footer: "Vamos conversar" call to action, social links and credits, flanked by decorative tile fields. */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contato" aria-labelledby="contact-title" className="relative overflow-hidden bg-panel py-16 sm:py-24">
      <Container className="relative lg:grid lg:grid-cols-[minmax(0,300px)_1fr_minmax(0,300px)] lg:items-center lg:gap-8">
        <TileField side="left" rows={3} minWidth={1024} variantOffset={2} className="hidden lg:col-start-1 lg:row-start-1 lg:block" />

        <div className="mx-auto flex max-w-[460px] flex-col items-center px-6 text-center lg:col-start-2 lg:row-start-1">
          <p className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">Contato</p>
          <h2 id="contact-title" className="mt-3 text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl">
            Vamos construir algo <span className="text-primary">juntos</span>.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            Tem uma vaga, um projeto ou só quer trocar uma ideia sobre front-end, acessibilidade ou Design Systems? Me chama por uma das redes abaixo.
          </p>

          <div className="mt-7">
            <SocialLinks />
          </div>

          <p className="mt-10 text-xs leading-relaxed text-ink-soft">
            {siteConfig.name} · {siteConfig.role}
            <br />
            {siteConfig.location}
          </p>
          <p className="mt-2 text-xs text-ink-muted">
            © {currentYear} {siteConfig.shortName}. Todos os direitos reservados.
          </p>
        </div>

        <TileField side="right" rows={3} minWidth={1024} variantOffset={8} className="hidden lg:col-start-3 lg:row-start-1 lg:block" />
      </Container>
    </footer>
  )
}
