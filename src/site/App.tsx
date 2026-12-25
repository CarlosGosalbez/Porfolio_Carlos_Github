import { site } from '../config/site'
import { yearsSince } from '../lib/format'
import { AiTesting } from './components/AiTesting'
import { Approach, Education, Skills } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { useLanguage } from './hooks/useLanguage'
import { usePointerGlow, useReveal } from './hooks/useEffects'
import { useTheme } from './hooks/useTheme'

export function App() {
  const { language, setLanguage, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const years = yearsSince(site.careerStart)
  useReveal()
  usePointerGlow()

  return <div className="page">
    <a className="skip-link" href="#contenido">{t.a11y.skip}</a>
    <Header t={t} language={language} setLanguage={setLanguage} theme={theme} toggleTheme={toggleTheme} />
    <main id="contenido">
      <Hero t={t} years={years} />
      <AiTesting t={t} />
      <Experience t={t} language={language} />
      <Projects t={t} />
      <Skills t={t} />
      <Approach t={t} />
      <Education t={t} />
      <Contact t={t} />
    </main>
    <Footer t={t} />
  </div>
}
