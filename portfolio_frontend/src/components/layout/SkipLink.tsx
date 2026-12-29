import { useI18n } from '../../i18n'
import { ButtonLink } from '../ui/ButtonLink'

export function SkipLink() {
  const { t } = useI18n()

  return (
    <ButtonLink href="#conteudo" size="sm" className="sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
      {t.skipLink}
    </ButtonLink>
  )
}
