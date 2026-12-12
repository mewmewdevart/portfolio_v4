import { siteConfig } from '../../data/site'
import { Container } from '../ui/Container'
import { ContactCallout } from '../ui/ContactCallout'
import { Copyright } from '../ui/Copyright'
import { SocialLinks } from '../ui/SocialLinks'
import { TileField } from '../ui/TileField'

/** Contact footer: "Vamos conversar" call to action, e-mail, social links and credits, flanked by decorative tile fields. */
export function Footer() {

  return (
    <footer id="contato" aria-labelledby="contact-title" className="relative overflow-hidden bg-panel py-16 sm:py-24">
      <Container className="relative lg:grid lg:grid-cols-[minmax(0,300px)_1fr_minmax(0,300px)] lg:items-center lg:gap-8">
        <TileField side="left" rows={3} minWidth={1024} variantOffset={2} className="hidden lg:col-start-1 lg:row-start-1 lg:block" />

        <div className="mx-auto flex max-w-[460px] flex-col items-center px-6 text-center lg:col-start-2 lg:row-start-1">
          <ContactCallout
            titleId="contact-title"
            title={
              <>
                Vamos construir algo <span className="text-primary">juntos</span>.
              </>
            }
            description="Tem uma vaga, um projeto ou só quer trocar uma ideia sobre front-end ou acessibilidade? Me manda um e-mail ou me chama nas redes."
          >
            {/* E-mail is the main action; the networks below are the alternative. */}
            <div className="mt-5">
              <SocialLinks />
            </div>
          </ContactCallout>

          <p className="mt-10 text-xs leading-relaxed text-ink-soft">
            {siteConfig.name} · {siteConfig.role}
            <br />
            {siteConfig.location}
          </p>
          <Copyright className="mt-2" />
        </div>

        <TileField side="right" rows={3} minWidth={1024} variantOffset={8} className="hidden lg:col-start-3 lg:row-start-1 lg:block" />
      </Container>
    </footer>
  )
}
