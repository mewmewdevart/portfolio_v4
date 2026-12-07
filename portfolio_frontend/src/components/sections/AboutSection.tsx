import { useRef } from 'react'
import { profile, siteConfig, skillGroups } from '../../data/site'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { PlaceholderImage } from '../ui/PlaceholderImage'
import { SocialLinks } from '../ui/SocialLinks'

export function AboutSection() {
  const scope = useRef<HTMLElement>(null)
  useScrollReveal(scope)

  return (
    <section ref={scope} id="sobre" aria-labelledby="about-title" className="px-2 sm:px-4">
      <div className="mx-auto grid max-w-[740px] gap-12 md:grid-cols-2 md:gap-10">
        {/* Profile card */}
        <div data-reveal className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4">
            <PlaceholderImage label={`Foto de ${siteConfig.name}`} className="size-[72px] rounded-full" />
            <div className="text-left">
              <h2 id="about-title" className="text-xl font-bold">
                {siteConfig.name}
                <span className="text-accent">.</span>
              </h2>
              <p className="text-[11px] text-ink-muted">{siteConfig.shortName}</p>
            </div>
          </div>

          <div className="mt-6 space-y-0.5 text-xs leading-relaxed text-ink">
            {profile.bio.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        {/* Skills table */}
        <dl data-reveal className="self-start border-t border-line text-xs">
          {skillGroups.map((group) => (
            <div key={group.label} className="grid grid-cols-[80px_1fr] gap-4 border-b border-line py-5">
              <dt className="font-bold">{group.label}</dt>
              <dd className="leading-loose text-ink">
                {group.items.join(', ')}, <span className="text-ink-muted">etc...</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
