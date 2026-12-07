import { lazy, Suspense } from 'react'
import { Header } from './components/layout/Header'
import { IntroCurtain } from './components/layout/IntroCurtain'
import { SkipLink } from './components/layout/SkipLink'
import { TopPanel } from './components/layout/TopPanel'
import { AboutSection } from './components/sections/AboutSection'
import { HeroSection } from './components/sections/HeroSection'

const ShowcaseGrid = lazy(() => import('./components/sections/ShowcaseGrid').then((m) => ({ default: m.ShowcaseGrid })))
const Footer = lazy(() => import('./components/layout/Footer').then((m) => ({ default: m.Footer })))
const BackToTop = lazy(() => import('./components/ui/BackToTop').then((m) => ({ default: m.BackToTop })))
const ClickStamp = lazy(() => import('./components/ui/ClickStamp').then((m) => ({ default: m.ClickStamp })))

export default function App() {
  return (
    <div className="relative overflow-x-clip">
      <IntroCurtain />
      <SkipLink />
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <TopPanel>
          <HeroSection />
          <AboutSection />
        </TopPanel>
        <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
          <ShowcaseGrid />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <BackToTop />
        <ClickStamp />
      </Suspense>
    </div>
  )
}
