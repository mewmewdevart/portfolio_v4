import { siteConfig } from '../../data/site'
import { useI18n } from '../../i18n'
// Usados pela lista de destaques rápidos (comentada abaixo):
// import { getProjectHref, handleSpaLinkClick } from '../../hooks/useProjectRoute'
import { PlaceholderImage } from '../ui/PlaceholderImage'
import { SocialLinks } from '../ui/SocialLinks'

/*
const QUICK_HIGHLIGHTS = [
  {
    id: 'google-dev-retro-os-challenge',
    tag: '1º lugar · 300+',
    title: 'Google AI x DEV',
    ariaLabel: 'Ver projeto: Retrô OS, 1º lugar entre mais de 300 portfólios no desafio Google AI x DEV',
  },
  {
    id: 'fiap-mutirao-citizen-tech',
    tag: '3x em 1º Lugar',
    title: 'Desafios da FIAP',
    ariaLabel: 'Ver projeto: Mutirão Citizen Tech, FIAP',
  },
  {
    id: '42sp-csstober-css-art',
    tag: 'Criadora · OSS',
    title: '42CSSTober',
    ariaLabel: 'Ver projeto: 42CSSTober, desafio open source criado por Larissa',
  },
  {
    id: '42sp-dojo-css-gatinho',
    tag: '42 São Paulo',
    title: 'Dojo CSS Gatinho',
    ariaLabel: 'Ver projeto: Dojo CSS Gatinho, 42 São Paulo',
  },
] as const
*/

export function AboutSection() {
  const { t, data } = useI18n()
  const { profile, skillGroups, siteMeta } = data

  return (
    <section id="sobre" aria-labelledby="about-title" className="px-2 sm:px-4">
      <div className="mx-auto grid max-w-[740px] gap-6 md:grid-cols-2 md:gap-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4">
            <PlaceholderImage
              src="/image_profile.webp"
              label={t.about.profilePhotoLabel(siteConfig.name)}
              loading="eager"
              fetchPriority="high"
              className="size-[72px] shrink-0 rounded-full object-top"
            />
            <div className="text-left">
              <h1 id="about-title" className="text-[17px] leading-snug font-bold tracking-tight text-ink sm:text-lg sm:whitespace-nowrap">
                {siteConfig.name}
                <span className="text-primary">.</span>
              </h1>
              <p className="mt-0.5 text-xs text-ink-soft">
                {siteConfig.shortName} · {siteMeta.location}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-2 text-[13px] leading-relaxed text-ink">
            {profile.bio.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="mt-5">
            <SocialLinks />
          </div>

          {/* <ul className="mt-5 grid w-full max-w-[340px] grid-cols-2 gap-2.5" aria-label="Destaques rápidos">
            {QUICK_HIGHLIGHTS.map((item) => (
              <li key={item.id}>
                <a
                  href={getProjectHref(item.id)}
                  aria-label={item.ariaLabel}
                  onClick={handleSpaLinkClick}
                  className="flex flex-col rounded-control border border-transparent bg-page px-3 py-2 text-left transition-[translate,border-color,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-ink/25 hover:bg-panel hover:shadow-card"
                >
                  <span className="text-xs font-bold tracking-wider text-primary-text uppercase">{item.tag}</span>
                  <span className="mt-0.5 truncate text-xs font-bold text-ink">{item.title}</span>
                </a>
              </li>
            ))}
          </ul> */}
        </div>

        <dl className="self-start text-xs">
          {skillGroups.map((group) => (
            <div key={group.label} className="grid grid-cols-[92px_1fr] items-baseline gap-2 border-b border-line py-3 last:border-b-0">
              <dt className="text-[13px] font-bold text-ink">{group.label}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-[6px] bg-page px-2 py-0.5 text-xs font-medium text-ink-soft"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
