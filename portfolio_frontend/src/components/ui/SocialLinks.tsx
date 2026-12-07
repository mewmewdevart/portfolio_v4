import { socialLinks } from '../../data/site'
import type { SocialNetwork } from '../../types'
import { SocialIcon } from './SocialIcon'

const hoverBrandClasses: Record<SocialNetwork, string> = {
  figma: 'hover:bg-[#F24E1E] hover:text-white focus-visible:bg-[#F24E1E] focus-visible:text-white',
  instagram: 'hover:bg-[#E4405F] hover:text-white focus-visible:bg-[#E4405F] focus-visible:text-white',
  linkedin: 'hover:bg-[#0A66C2] hover:text-white focus-visible:bg-[#0A66C2] focus-visible:text-white',
  github: 'hover:bg-[#24292F] hover:text-white focus-visible:bg-[#24292F] focus-visible:text-white',
  behance: 'hover:bg-[#1769FF] hover:text-white focus-visible:bg-[#1769FF] focus-visible:text-white',
}

/** Row of round white icon buttons (used in the profile and the footer). */
export function SocialLinks() {
  return (
    <ul className="flex flex-wrap justify-center gap-3" aria-label="Redes sociais">
      {socialLinks.map((link) => (
        <li key={link.network}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} (abre em uma nova aba)`}
            className={`grid size-10 place-items-center rounded-full bg-panel text-ink shadow-icon transition-all duration-300 hover:-translate-y-1 ${hoverBrandClasses[link.network]}`}
          >
            <SocialIcon network={link.network} />
          </a>
        </li>
      ))}
    </ul>
  )
}
