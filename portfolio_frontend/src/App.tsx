import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { IntroCurtain } from './components/layout/IntroCurtain'
import { SkipLink } from './components/layout/SkipLink'
import { TopPanel } from './components/layout/TopPanel'
import { AboutSection } from './components/sections/AboutSection'
import { HeroSection } from './components/sections/HeroSection'
import { ShowcaseSection } from './components/sections/ShowcaseSection'
import { BackToTop } from './components/ui/BackToTop'
import { ClickStamp } from './components/ui/ClickStamp'
import { showcaseSections } from './data/content'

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
        {showcaseSections.map((section) => (
          <ShowcaseSection key={section.id} {...section} />
        ))}
      </main>
      <Footer />
      <BackToTop />
      <ClickStamp />
    </div>
  )
}
