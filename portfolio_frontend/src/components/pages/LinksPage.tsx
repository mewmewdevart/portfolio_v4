import { faArrowUpFromBracket } from '@fortawesome/free-solid-svg-icons/faArrowUpFromBracket'
import { useCallback, useRef, useState } from 'react'
import type { BioLink, BioLinkIcon, BioLinkTone } from '../../data/links'
import { handleSpaLinkClick } from '../../hooks/useProjectRoute'
import { useI18n } from '../../i18n'
import type { SocialNetwork } from '../../types'
import { LogoMark } from '../layout/LogoMark'
import { ContactCallout } from '../ui/ContactCallout'
import { Container } from '../ui/Container'
import { Copyright } from '../ui/Copyright'
import { ExternalIcon, ExternalLink } from '../ui/ExternalLink'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { FaIcon, ShareLinksModal } from '../ui/ShareLinksModal'
import { SocialIcon } from '../ui/SocialIcon'
import { TileField } from '../ui/TileField'

/** Simplified line glyphs for destinations that are not in SocialIcon (not official brand marks). */
const extraGlyphs: Record<Exclude<BioLinkIcon, SocialNetwork | 'portfolio'>, string> = {
  itch: 'M6 8h12a4 4 0 0 1 4 4v1a4 4 0 0 1-7 2.6H9A4 4 0 0 1 2 13v-1a4 4 0 0 1 4-4Zm1 2.5v3m-1.5-1.5h3M16 11.5h.01M18 13.5h.01',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01',
  fiverr: 'M3 12 12 3h7a2 2 0 0 1 2 2v7l-9 9-9-9Zm13-5h.01',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
}

function LinkGlyph({ icon, className = 'size-5' }: { icon: BioLinkIcon; className?: string }) {
  if (icon === 'portfolio') {
    return <img src="/cat.svg" alt="" aria-hidden="true" className="w-16 shrink-0" />
  }
  if (icon in extraGlyphs) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={extraGlyphs[icon as keyof typeof extraGlyphs]} />
      </svg>
    )
  }
  return <SocialIcon network={icon as SocialNetwork} className={className} />
}

/** Every pairing reaches AAA (7:1) for both label and description. */
const toneClasses: Record<BioLinkTone, { tile: string; description: string }> = {
  ink: { tile: 'bg-ink text-white', description: 'text-white' },
  secondary: { tile: 'bg-secondary-soft text-ink', description: 'text-ink' },
  accent: { tile: 'bg-accent-soft text-ink', description: 'text-ink' },
  panel: { tile: 'border border-line bg-panel text-ink', description: 'text-ink-soft' },
}

function LinkTile({ link }: { link: BioLink }) {
  const tone = toneClasses[link.tone]
  const isInternal = link.href.startsWith('/')
  const isMail = link.href.startsWith('mailto:')
  const className = `group flex h-full min-h-28 rounded-tile p-4 shadow-card transition-[translate,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card-hover ${tone.tile} ${link.wide ? 'min-h-20 flex-row items-center gap-4' : 'flex-col justify-between gap-4'
    }`

  const content = (
    <>
      <span className={`flex items-start justify-between ${link.wide ? 'order-last ml-auto' : ''}`}>
        {!link.wide && <LinkGlyph icon={link.icon} />}
        <span aria-hidden="true" className="transition-[translate] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {isInternal || isMail ? <ArrowIcon /> : <ExternalIcon />}
        </span>
      </span>
      {link.wide && (
        <span className="grid size-16 shrink-0 place-items-center rounded-full bg-panel">
          <LinkGlyph icon={link.icon} />
        </span>
      )}
      <span>
        <span className={`block font-bold ${link.wide ? 'text-lg' : 'text-base'}`}>{link.label}</span>
        <span className={`block text-sm ${tone.description}`}>{link.description}</span>
      </span>
    </>
  )

  if (isInternal) {
    return (
      <a href={link.href} onClick={handleSpaLinkClick} className={className}>
        {content}
      </a>
    )
  }
  if (isMail) {
    return (
      <a href={link.href} className={className}>
        {content}
      </a>
    )
  }
  return (
    <ExternalLink href={link.href} className={className}>
      {content}
    </ExternalLink>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

/**
 * Link-in-bio page (/links): bento grid with the profile as the hero tile.
 * Lives outside the site chrome (no header or footer) so it loads fast from social bios.
 */
export function LinksPage() {
  const { t, data } = useI18n()
  const { bioLinks, linksProfile } = data
  const [featuredLink, ...otherLinks] = bioLinks
  const [isShareOpen, setIsShareOpen] = useState(false)
  const shareButtonRef = useRef<HTMLButtonElement>(null)
  const closeShare = useCallback(() => setIsShareOpen(false), [])

  return (
    <div className="relative flex min-h-dvh overflow-hidden bg-panel py-0">
      <Container className="relative mx-auto my-0 lg:grid lg:grid-cols-[1fr_minmax(0,28rem)_1fr] lg:items-start lg:gap-6 xl:gap-8">
        <TileField
          side="left"
          rows={11}
          minWidth={1024}
          variantOffset={0}
          animated={false}
          monochrome
          className="mt-0 hidden pt-0 lg:col-start-1 lg:row-start-1 lg:block"
        />

        <div className="mt-4 relative z-10 mx-auto flex w-full max-w-md flex-col gap-3 py-6 sm:py-8 lg:col-start-2 lg:row-start-1">
          <header className="flex flex-col items-center gap-2 pt-5 text-ink">
            <LogoMark className="cursor-pointer w-24 shrink-0 overflow-visible text-ink" />
            <div className="min-w-0 text-center">
              <h1 className="text-2xl leading-tight font-bold">{linksProfile.name}</h1>
              <p className="text-sm font-medium text-ink-soft">{linksProfile.handle}</p>
              <p className="mt-1 text-sm text-ink-soft text-center">{linksProfile.tagline}</p>
            </div>
          </header>

          {/* After the header in reading order (name first), pinned top-left / top-right visually. */}
          <LanguageSwitcher className="absolute top-1 left-0" />
          <button
            ref={shareButtonRef}
            type="button"
            onClick={() => setIsShareOpen(true)}
            aria-label={t.linksPage.shareButtonAria}
            aria-haspopup="dialog"
            aria-expanded={isShareOpen}
            className="absolute top-0 right-0 grid size-11 place-items-center rounded-full border border-line bg-panel text-ink shadow-xs transition-[translate,background-color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-card"
          >
            <FaIcon icon={faArrowUpFromBracket} className="size-4" />
          </button>

          <nav aria-label={t.linksPage.navAriaLabel(linksProfile.name)} className="flex flex-col gap-3">
            {featuredLink && (
              <ul className="grid grid-cols-2 gap-3">
                <li className={featuredLink.wide ? 'col-span-2' : undefined}>
                  <LinkTile link={featuredLink} />
                </li>
              </ul>
            )}

            <h2 id="links-onde-encontrar" className="pt-1 text-center text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">
              {t.linksPage.whereToFindMe}
            </h2>

            <ul aria-labelledby="links-onde-encontrar" className="grid grid-cols-2 gap-3">
              {otherLinks.map((link) => (
                <li key={link.id} className={link.wide ? 'col-span-2' : undefined}>
                  <LinkTile link={link} />
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="links-contact-title" className="mt-4 flex flex-col items-center px-2 text-center">
            <ContactCallout
              titleId="links-contact-title"
              title={
                <>
                  {t.linksPage.emailCalloutPrefix}
                  <span className="text-primary">{t.linksPage.emailCalloutHighlight}</span>
                  {t.linksPage.emailCalloutSuffix}
                </>
              }
              description={t.linksPage.emailCalloutDescription}
            />
          </section>

          <footer className="mt-4 text-center">
            <Copyright />
          </footer>
        </div>

        <TileField
          side="right"
          rows={11}
          minWidth={1024}
          variantOffset={6}
          animated={false}
          monochrome
          className="mt-0 hidden pt-0 lg:col-start-3 lg:row-start-1 lg:block"
        />
      </Container>

      <ShareLinksModal
        isOpen={isShareOpen}
        onClose={closeShare}
        returnFocusRef={shareButtonRef}
      />
    </div>
  )
}
