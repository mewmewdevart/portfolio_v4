import { socialLinks } from '../../data/site'
import { useI18n } from '../../i18n'
import type { SocialNetwork } from '../../types'
import { ExternalLink } from './ExternalLink'
import { SocialIcon } from './SocialIcon'
import { Tooltip } from './Tooltip'

const hoverBrandClasses: Record<SocialNetwork, string> = {
  figma: 'hover:bg-[#F24E1E] hover:text-white focus-visible:bg-[#F24E1E] focus-visible:text-white',
  linkedin: 'hover:bg-[#0A66C2] hover:text-white focus-visible:bg-[#0A66C2] focus-visible:text-white',
  github: 'hover:bg-[#24292F] hover:text-white focus-visible:bg-[#24292F] focus-visible:text-white',
  behance: 'hover:bg-[#1769FF] hover:text-white focus-visible:bg-[#1769FF] focus-visible:text-white',
  codepen: 'hover:bg-[#1E1F26] hover:text-white focus-visible:bg-[#1E1F26] focus-visible:text-white',
}

/** Row of round white icon buttons (used in the profile and the footer). */
export function SocialLinks() {
  const { t } = useI18n()

  return (
    <ul className="flex flex-wrap justify-center gap-3" aria-label={t.socialLinks.listAriaLabel}>
      {socialLinks.map((link) => (
        <li key={link.network}>
          <Tooltip label={link.label}>
            <ExternalLink
              href={link.url}
              aria-label={link.label}
              className={`grid size-11 place-items-center rounded-full bg-panel text-ink shadow-card transition-[translate,background-color,color] duration-200 ease-out hover:-translate-y-0.5 ${hoverBrandClasses[link.network]}`}
            >
              <SocialIcon network={link.network} />
            </ExternalLink>
          </Tooltip>
        </li>
      ))}
    </ul>
  )
}
