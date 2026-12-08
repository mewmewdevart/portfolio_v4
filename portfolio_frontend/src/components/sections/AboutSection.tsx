import { profile, siteConfig, skillGroups } from '../../data/site'
import { getProjectHref } from '../../hooks/useProjectRoute'
import { PlaceholderImage } from '../ui/PlaceholderImage'
import { SocialLinks } from '../ui/SocialLinks'

const QUICK_HIGHLIGHTS = [
  { id: 'web-retro-portfolio', tag: '1º Lugar', title: 'Google AI x DEV' },
  { id: 'web-mutirao-gs-2026', tag: 'Citizen Tech', title: 'Mutirão · FIAP' },
  { id: 'oss-42csstober', tag: 'Open Source', title: '42CSSTober' },
  { id: 'oss-42sp-dojos-gatinho', tag: '42 São Paulo', title: 'Dojo CSS Gatinho' },
] as const

export function AboutSection() {
  return (
    <section id="sobre" aria-labelledby="about-title" className="px-2 sm:px-4">
      <div className="mx-auto grid max-w-[740px] gap-10 md:grid-cols-2 md:gap-10">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4">
            <PlaceholderImage src="/image_profile.webp" label={`Foto de ${siteConfig.name}`} loading="eager" fetchPriority="high" className="size-[72px] shrink-0 rounded-full object-top" />
            <div className="text-left">
              <h2 id="about-title" className="text-[17px] leading-snug font-bold tracking-tight sm:text-lg sm:whitespace-nowrap">
                {siteConfig.name}
                <span className="text-accent">.</span>
              </h2>
              <p className="mt-0.5 text-[11px] text-ink-muted">
                {siteConfig.shortName} · {siteConfig.location}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-2 text-xs leading-relaxed text-ink">
            {profile.bio.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="mt-5">
            <SocialLinks />
          </div>

          <ul className="mt-5 grid w-full max-w-[340px] grid-cols-2 gap-2.5" aria-label="Destaques rápidos">
            {QUICK_HIGHLIGHTS.map((item) => (
              <li key={item.id}>
                <a
                  href={getProjectHref(item.id)}
                  className="flex flex-col rounded-control border border-transparent bg-page px-3 py-2 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/25 hover:bg-panel hover:shadow-sm"
                >
                  <span className="text-[10px] font-bold tracking-wider text-accent uppercase">{item.tag}</span>
                  <span className="mt-0.5 truncate text-xs font-bold text-ink">{item.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <dl className="self-start border-t border-line text-xs">
          {skillGroups.map((group) => (
            <div key={group.label} className="grid grid-cols-[80px_1fr] gap-4 border-b border-line py-4.5">
              <dt className="font-bold">{group.label}</dt>
              <dd className="leading-relaxed text-ink">
                {group.items.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
