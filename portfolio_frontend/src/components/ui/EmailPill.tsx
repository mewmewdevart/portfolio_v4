import { faCheck } from '@fortawesome/free-solid-svg-icons/faCheck'
import { faCopy } from '@fortawesome/free-solid-svg-icons/faCopy'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons/faEnvelope'
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons/faPaperPlane'
import { siteConfig } from '../../data/site'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { useI18n } from '../../i18n'
import { FaIcon } from './ShareLinksModal'

interface EmailPillProps {
  className?: string
}

const textClasses = 'min-w-0 text-left text-xs font-medium text-ink sm:text-sm'
// No display utility here: each variant sets its own so 'hidden' never fights 'inline-flex'.
const actionClasses =
  'min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-bold transition-[background-color,color,box-shadow] duration-200 ease-out sm:px-3.5'

/**
 * One look everywhere: light-gray pill (same bg-page as the animated tiles) with a line border and soft shadow; the border keeps it visible on the gray page
 * (/links) and the white footer panel.
 *
 * E-mail address with one main action that follows how the screen is used, not the device model:
 * touch (pointer: coarse) → "Enviar" opens the mail app; the address stays selectable for long-press copy.
 * mouse (pointer: fine / default) → "Copiar", since mailto often opens an unconfigured desktop client.
 * Both variants ship in the prerendered HTML and CSS picks one, so nothing jumps after load.
 */
export function EmailPill({ className = '' }: EmailPillProps) {
  const { t } = useI18n()
  const { copyState, copied, copy } = useCopyToClipboard()
  const { email } = siteConfig
  const [user, domain] = email.split('@')
  // If it must wrap, break after the @ rather than mid-domain.
  const emailText = (
    <>
      {user}@<wbr />
      {domain}
    </>
  )

  return (
    <div
      data-no-stamp
      className={`inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-page py-1 pr-1 pl-3 shadow-xs sm:pl-3.5 ${className}`}
    >
      <FaIcon icon={faEnvelope} className="size-3.5 shrink-0 text-ink-muted" />
      <a
        href={`mailto:${email}`}
        className={`${textClasses} underline decoration-ink/30 underline-offset-2 transition-colors hover:decoration-ink pointer-coarse:hidden`}
      >
        {emailText}
      </a>
      <span className={`${textClasses} hidden select-all pointer-coarse:inline`}>{emailText}</span>

      <button
        type="button"
        onClick={() => copy(email)}
        aria-label={copied ? t.emailPill.copiedAria : t.emailPill.copyAria(email)}
        className={`${actionClasses} inline-flex pointer-coarse:hidden ${
          copied ? 'bg-primary text-white' : 'bg-secondary-soft text-ink hover:bg-secondary'
        }`}
      >
        <FaIcon icon={copied ? faCheck : faCopy} className="size-3.5" />
        {/* Icon-only below sm so the address fits on one line; aria-label keeps the name. */}
        <span className="hidden sm:inline">
          {copied ? t.emailPill.copied : copyState === 'error' ? t.emailPill.copyError : t.emailPill.copy}
        </span>
      </button>
      <a
        href={`mailto:${email}`}
        aria-label={t.emailPill.sendAria(email)}
        className={`${actionClasses} hidden bg-secondary-soft text-ink hover:bg-secondary pointer-coarse:inline-flex`}
      >
        <FaIcon icon={faPaperPlane} className="size-3.5" />
        <span className="hidden sm:inline">{t.emailPill.send}</span>
      </a>
      <span role="status" className="sr-only">
        {copied
          ? t.emailPill.statusCopied
          : copyState === 'error'
            ? t.emailPill.statusError
            : ''}
      </span>
    </div>
  )
}
