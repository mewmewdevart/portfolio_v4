import type { ReactNode } from 'react'
import { Container } from '../ui/Container'
import { TileField } from '../ui/TileField'

/** Top hero and profile band flanked by decorative motion tile fields. */
export function TopPanel({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-panel pt-[78px] pb-14 sm:pt-[86px] sm:pb-20">
      <Container className="relative xl:grid xl:grid-cols-[1fr_minmax(0,740px)_1fr] xl:items-start xl:gap-5 2xl:gap-6">
        <TileField side="left" minWidth={1280} variantOffset={0} className="hidden xl:col-start-1 xl:row-start-1 xl:block" />
        <div className="relative z-10 mx-auto flex w-full max-w-[740px] flex-col gap-8 sm:gap-10 xl:col-start-2 xl:row-start-1">
          {children}
          <TileField side="left" rows={2} variantOffset={4} className="xl:hidden" />
        </div>
        <TileField side="right" minWidth={1280} variantOffset={6} className="hidden xl:col-start-3 xl:row-start-1 xl:block" />
      </Container>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-panel to-transparent" />
    </div>
  )
}
