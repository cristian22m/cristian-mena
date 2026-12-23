import { useEffect } from 'react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { About } from './components/sections/About'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { TechnicalProfile } from './components/sections/TechnicalProfile'
import { sectionIds } from './data/portfolio'
import { useScrollReveal } from './hooks/useScrollReveal'
import { useLanguage, type Language } from './i18n/useLanguage'

function App({ initialLanguage }: { initialLanguage: Language }) {
  const { language, copy, selectLanguage } = useLanguage(initialLanguage)

  useEffect(() => {
    const initialTarget = window.location.hash.slice(1)
    document.getElementById(initialTarget)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  useScrollReveal()

  return (
    <>
      <a className="skip-link" href={`#${sectionIds.main}`} data-menu-background>
        {copy.header.skipToContent}
      </a>
      <Header copy={copy.header} language={language} onLanguageChange={selectLanguage} />
      <main id={sectionIds.main} tabIndex={-1} data-menu-background>
        <Hero copy={copy.hero} profilesLabel={copy.contact.profilesLabel} />
        <Projects copy={copy.projects} />
        <Experience copy={copy.experience} />
        <TechnicalProfile copy={copy.profile} />
        <About copy={copy.about} />
      </main>
      <Footer copy={copy} />
    </>
  )
}

export default App
