import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { SkipLink } from './components/layout/SkipLink'
import { TopPanel } from './components/layout/TopPanel'
import { ProjectDetailPage } from './components/pages/ProjectDetailPage'
import { SectionProjectsPage } from './components/pages/SectionProjectsPage'
import { AboutSection } from './components/sections/AboutSection'
import { EducationSection, ExperienceSection } from './components/sections/ExperienceSection'
import { HeroSection } from './components/sections/HeroSection'
import { ShowcaseGrid } from './components/sections/ShowcaseGrid'
import { BackToTop } from './components/ui/BackToTop'
import { ClickStamp } from './components/ui/ClickStamp'
import { ResumeButton } from './components/ui/ResumeButton'
import { useAppRoute } from './hooks/useProjectRoute'

interface AppProps {
  initialPath?: string
}

export default function App({ initialPath }: AppProps) {
  const activeRoute = useAppRoute(initialPath)

  return (
    <div className="relative overflow-x-clip">
      <SkipLink />
      <Header initialPath={initialPath} />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        {activeRoute?.type === 'project' ? (
          <ProjectDetailPage key={activeRoute.id} projectId={activeRoute.id} />
        ) : activeRoute?.type === 'section' ? (
          <SectionProjectsPage
            key={activeRoute.id}
            sectionId={activeRoute.id}
            initialCategory={activeRoute.defaultCategory}
          />
        ) : (
          <>
            <TopPanel>
              <HeroSection />
              <AboutSection />
              <ExperienceSection />
              <EducationSection />
              <div className="flex justify-center">
                <ResumeButton />
              </div>
            </TopPanel>
            <ShowcaseGrid />
          </>
        )}
      </main>
      <Footer />
      <BackToTop />
      <ClickStamp />
    </div>
  )
}
