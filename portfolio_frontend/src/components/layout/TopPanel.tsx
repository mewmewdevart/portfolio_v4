import type { ReactNode } from 'react'
import { Container } from '../ui/Container'
import { TileField } from '../ui/TileField'

/**
 * White panel that wraps the hero and profile. On wide screens the 740px
 * central column is flanked by 3-column decorative tile fields inside the
 * shared 1500px container.
 */
export function TopPanel({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-panel pt-[88px] pb-16 sm:pt-[96px] sm:pb-24">
      <Container className="relative xl:grid xl:grid-cols-[1fr_minmax(0,740px)_1fr] xl:items-start xl:gap-5 2xl:gap-6">
        <TileField side="left" className="hidden xl:block" />
        <div className="relative z-10 mx-auto flex w-full max-w-[740px] flex-col gap-12">{children}</div>
        <TileField side="right" className="hidden xl:block" />
      </Container>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-panel to-transparent" />
    </div>
  )
}
