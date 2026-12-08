import { lazy, Suspense, useState } from 'react'
import { Header } from './components/layout/Header'
import { IntroCurtain } from './components/layout/IntroCurtain'
import { SkipLink } from './components/layout/SkipLink'
import { TopPanel } from './components/layout/TopPanel'
import { AboutSection } from './components/sections/AboutSection'
import { HeroSection } from './components/sections/HeroSection'
import { parseAppRoute, useAppRoute } from './hooks/useProjectRoute'

const ShowcaseGrid = lazy(() => import('./components/sections/ShowcaseGrid').then((m) => ({ default: m.ShowcaseGrid })))
const ProjectDetailPage = lazy(() => import('./components/pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })))
const SectionProjectsPage = lazy(() => import('./components/pages/SectionProjectsPage').then((m) => ({ default: m.SectionProjectsPage })))
const Footer = lazy(() => import('./components/layout/Footer').then((m) => ({ default: m.Footer })))
const BackToTop = lazy(() => import('./components/ui/BackToTop').then((m) => ({ default: m.BackToTop })))
const ClickStamp = lazy(() => import('./components/ui/ClickStamp').then((m) => ({ default: m.ClickStamp })))

export default function App() {
  const [showIntro] = useState(() => !parseAppRoute())
  const activeRoute = useAppRoute()

  return (
    <div className="relative overflow-x-clip">
      {showIntro && <IntroCurtain />}
      <SkipLink />
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        {activeRoute?.type === 'project' ? (
          <Suspense fallback={<div className="min-h-[75vh]" aria-hidden="true" />}>
            <ProjectDetailPage key={activeRoute.id} projectId={activeRoute.id} />
          </Suspense>
        ) : activeRoute?.type === 'section' ? (
          <Suspense fallback={<div className="min-h-[75vh]" aria-hidden="true" />}>
            <SectionProjectsPage key={activeRoute.id} sectionId={activeRoute.id} />
          </Suspense>
        ) : (
          <>
            <TopPanel>
              <HeroSection />
              <AboutSection />
            </TopPanel>
            <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
              <ShowcaseGrid />
            </Suspense>
          </>
        )}
      </main>
      <Suspense fallback={null}>
        <Footer />
        <BackToTop />
        <ClickStamp />
      </Suspense>
    </div>
  )
}
