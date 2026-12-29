import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { SkipLink } from './components/layout/SkipLink'
import { TopPanel } from './components/layout/TopPanel'
import { LinksPage } from './components/pages/LinksPage'
import { ProjectDetailPage } from './components/pages/ProjectDetailPage'
import { ProjectsPage } from './components/pages/ProjectsPage'
import { AboutSection } from './components/sections/AboutSection'
import { EducationSection, ExperienceSection } from './components/sections/ExperienceSection'
import { HeroSection } from './components/sections/HeroSection'
import { ShowcaseGrid } from './components/sections/ShowcaseGrid'
import { BackToTop } from './components/ui/BackToTop'
import { ClickStamp } from './components/ui/ClickStamp'
import { ResumeButton } from './components/ui/ResumeButton'
import { useAppRoute } from './hooks/useProjectRoute'
import { I18nProvider, useI18n } from './i18n'

interface AppProps {
  initialPath?: string
}

function AppContent({ initialPath }: AppProps) {
  const { locale, bundle, allProjects } = useI18n()
  const activeRoute = useAppRoute(initialPath, { locale, bundle, projects: allProjects })

  if (activeRoute?.type === 'links') {
    return (
      <div className="relative overflow-x-clip">
        <main id="conteudo" tabIndex={-1} className="outline-none">
          <LinksPage />
        </main>
        <ClickStamp />
      </div>
    )
  }

  return (
    <div className="relative overflow-x-clip">
      <SkipLink />
      <Header initialPath={initialPath} />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        {activeRoute?.type === 'project' ? (
          <ProjectDetailPage key={activeRoute.id} projectId={activeRoute.id} />
        ) : activeRoute?.type === 'projects' ? (
          <ProjectsPage activeSection={activeRoute.section} />
        ) : (
          <>
            <TopPanel>
              <HeroSection />
              <AboutSection />
              <ExperienceSection />
              <EducationSection />
              <div className="flex justify-center">
                <ResumeButton disabled />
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

export default function App({ initialPath }: AppProps) {
  return (
    <I18nProvider>
      <AppContent initialPath={initialPath} />
    </I18nProvider>
  )
}
