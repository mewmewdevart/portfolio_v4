import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { faCheck } from '@fortawesome/free-solid-svg-icons/faCheck'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons/faEnvelope'
import { faLink } from '@fortawesome/free-solid-svg-icons/faLink'
import { faXmark } from '@fortawesome/free-solid-svg-icons/faXmark'
import { useEffect, useRef, type RefObject } from 'react'
import { siteConfig } from '../../data/site'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { useI18n } from '../../i18n'
import { LogoMark } from '../layout/LogoMark'
import { ExternalLink } from './ExternalLink'
import { SocialIcon } from './SocialIcon'

interface ShareLinksModalProps {
  isOpen: boolean
  onClose: () => void
  returnFocusRef?: RefObject<HTMLElement | null>
}

export function FaIcon({ icon, className = 'size-4' }: { icon: IconDefinition; className?: string }) {
  const [width, height, , , pathData] = icon.icon
  const path = Array.isArray(pathData) ? pathData[0] : pathData
  return (
    <svg viewBox={`0 0 ${width} ${height}`} fill="currentColor" className={className} aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

function WhatsAppIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2.5 22l4.96-1.05A9.94 9.94 0 1 0 12.04 2Zm5.8 14.08c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.2-4.96-4.4-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.3.59-.37.78-.37h.56c.18 0 .42-.07.66.5.24.58.82 2.02.9 2.17.07.15.12.32.02.52-.1.2-.14.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
    </svg>
  )
}

/** Accessible share modal matching the portfolio design system (card preview + copy, WhatsApp, email, LinkedIn). */
export function ShareLinksModal({ isOpen, onClose, returnFocusRef }: ShareLinksModalProps) {
  const { t, data } = useI18n()
  const { linksProfile } = data
  const { copyState, copied, copy } = useCopyToClipboard()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Native modal <dialog>: showModal() keeps Tab inside it and makes the rest of the page inert.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!isOpen || !dialog) return

    if (!dialog.open) dialog.showModal()
    closeButtonRef.current?.focus()

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const returnFocusEl = returnFocusRef?.current
    return () => {
      document.body.style.overflow = prevOverflow
      if (dialog.open) dialog.close()
      returnFocusEl?.focus()
    }
  }, [isOpen, returnFocusRef])

  if (!isOpen) return null

  // Always the clean canonical link, without query strings or hashes from the address bar.
  const shareUrl = `${siteConfig.url}/links`
  const displayUrl = shareUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
  const shareText = `${linksProfile.name} · ${linksProfile.tagline}`

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${shareText} — ${shareUrl}`)}`
  const mailHref = `mailto:?subject=${encodeURIComponent(`Links · ${linksProfile.name}`)}&body=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`

  const handleCopy = () => copy(shareUrl, dialogRef.current)

  const circleBtnBase =
    'grid size-12 place-items-center rounded-full shadow-xs transition-[translate,background-color,color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card'

  return (
    <dialog
      ref={dialogRef}
      data-no-stamp
      aria-labelledby="share-links-title"
      onCancel={(event) => {
        // Esc: let React state drive the close so focus returns to the trigger.
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        // Only the backdrop targets the <dialog> itself; the card content sits in the inner div.
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md overflow-visible rounded-card border border-line bg-panel p-0 text-ink shadow-raised backdrop:bg-ink/45 backdrop:backdrop-blur-[2px]"
    >
      <div className="p-5 sm:p-6">
        <div className="relative flex items-center justify-center">
          <h2 id="share-links-title" className="text-base font-bold text-ink">
            {t.shareModal.title}
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.shareModal.closeAria}
            className="absolute right-0 grid size-11 place-items-center rounded-full border border-line bg-page text-ink transition-colors hover:border-ink/25 hover:bg-bubble/70"
          >
            <FaIcon icon={faXmark} className="size-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-col items-center rounded-card bg-ink px-6 py-7 text-center text-white shadow-card">
          <LogoMark className="pointer-events-none w-20 shrink-0 overflow-visible text-white" />
          <p className="mt-3 text-lg leading-snug font-bold">{linksProfile.name}</p>
          <p className="mt-0.5 text-xs text-white/80">{linksProfile.tagline}</p>
          <p className="mt-3 max-w-full truncate rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90 select-all">
            {displayUrl}
          </p>
        </div>

        <ul className="mt-6 grid grid-cols-4 gap-2 text-center">
          <li className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? t.shareModal.copiedLinkAria : t.shareModal.copyLinkAria}
              className={`${circleBtnBase} ${copied ? 'bg-primary text-white' : 'bg-secondary-soft text-ink hover:bg-secondary'
                }`}
            >
              <FaIcon icon={copied ? faCheck : faLink} className="size-4" />
            </button>
            <span className="text-xs font-medium text-ink-soft">
              {copied ? t.shareModal.copied : copyState === 'error' ? t.shareModal.copyError : t.shareModal.copyLink}
            </span>
          </li>

          <li className="flex flex-col items-center gap-1.5">
            <ExternalLink
              href={whatsappHref}
              aria-label={t.shareModal.shareWhatsappAria}
              className={`${circleBtnBase} border border-line bg-page text-ink hover:border-transparent hover:bg-[#128C7E] hover:text-white focus-visible:bg-[#128C7E] focus-visible:text-white`}
            >
              <WhatsAppIcon className="size-5" />
            </ExternalLink>
            <span className="text-xs font-medium text-ink-soft">WhatsApp</span>
          </li>

          <li className="flex flex-col items-center gap-1.5">
            <a
              href={mailHref}
              aria-label={t.shareModal.shareEmailAria}
              className={`${circleBtnBase} border border-line bg-page text-ink hover:border-transparent hover:bg-accent-soft hover:text-ink focus-visible:bg-accent-soft`}
            >
              <FaIcon icon={faEnvelope} className="size-4" />
            </a>
            <span className="text-xs font-medium text-ink-soft">{t.shareModal.emailLabel}</span>
          </li>

          <li className="flex flex-col items-center gap-1.5">
            <ExternalLink
              href={linkedInHref}
              aria-label={t.shareModal.shareLinkedInAria}
              className={`${circleBtnBase} border border-line bg-page text-ink hover:border-transparent hover:bg-[#0A66C2] hover:text-white focus-visible:bg-[#0A66C2] focus-visible:text-white`}
            >
              <SocialIcon network="linkedin" className="size-4" />
            </ExternalLink>
            <span className="text-xs font-medium text-ink-soft">LinkedIn</span>
          </li>
        </ul>

        <span role="status" className="sr-only">
          {copied
            ? t.shareModal.statusCopied
            : copyState === 'error'
              ? t.shareModal.statusError
              : ''}
        </span>
      </div>
    </dialog>
  )
}
