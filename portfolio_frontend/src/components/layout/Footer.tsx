import { siteConfig } from '../../data/site'
import { useI18n } from '../../i18n'
import { Container } from '../ui/Container'
import { ContactCallout } from '../ui/ContactCallout'
import { Copyright } from '../ui/Copyright'
import { SocialLinks } from '../ui/SocialLinks'
import { TileField } from '../ui/TileField'

/** Contact footer: call to action, e-mail, social links and credits, flanked by decorative tile fields. */
export function Footer() {
  const { t, data } = useI18n()

  return (
    <footer id="contato" aria-labelledby="contact-title" className="relative overflow-hidden bg-panel py-16 sm:py-24">
      <Container className="relative lg:grid lg:grid-cols-[minmax(0,300px)_1fr_minmax(0,300px)] lg:items-center lg:gap-8">
        <TileField side="left" rows={3} minWidth={1024} variantOffset={2} className="hidden lg:col-start-1 lg:row-start-1 lg:block" />

        <div className="mx-auto flex max-w-[460px] flex-col items-center px-6 text-center lg:col-start-2 lg:row-start-1">
          <ContactCallout
            titleId="contact-title"
            title={
              <>
                {t.footer.titlePrefix}
                <span className="text-primary">{t.footer.titleHighlight}</span>
                {t.footer.titleSuffix}
              </>
            }
            description={t.footer.description}
          >
            {/* E-mail is the main action; the networks below are the alternative. */}
            <div className="mt-5">
              <SocialLinks />
            </div>
          </ContactCallout>

          <p className="mt-10 text-xs leading-relaxed text-ink-soft">
            {siteConfig.name} · {data.siteMeta.role}
            <br />
            {data.siteMeta.location}
          </p>
          <Copyright className="mt-2" />
        </div>

        <TileField side="right" rows={3} minWidth={1024} variantOffset={8} className="hidden lg:col-start-3 lg:row-start-1 lg:block" />
      </Container>
    </footer>
  )
}
