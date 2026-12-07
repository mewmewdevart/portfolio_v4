import { ButtonLink } from '../ui/ButtonLink'

export function SkipLink() {
  return (
    <ButtonLink href="#conteudo" size="sm" className="sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
      Pular para o conteúdo
    </ButtonLink>
  )
}
