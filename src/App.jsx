import { projectSections } from './data/projects.js'
import { experience } from './data/experience.js'
import { involvements } from './data/involvements.js'
import { skillGroups } from './data/skills.js'
import { expertiseAreas } from './data/techexpertise.js'
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useReveal } from './components/useReveal.js'
// About is hidden for now; restore this import and <About /> below to bring it back.
// import About from './sections/About.jsx'
import Contact from './sections/Contact.jsx'
import Clouds from './components/Clouds.jsx'
import Experience from './sections/Experience.jsx'
import Hero from './sections/Hero.jsx'
import Involvements from './sections/Involvements.jsx'
import Projects from './sections/Projects.jsx'
import Skydiving from './components/Skydiving.jsx'
import TechnicalExpertise from './sections/Expertise.jsx'

const currentYear = new Date().getFullYear()

function App() {


  const [activeSection, setActiveSection] = useState(null)
  const [isDarkMode, setIsDarkMode] = useState(false)
  useReveal()

  const toggleTheme = (event) => {
    const nextDarkMode = !isDarkMode
    const applyTheme = () => {
      document.documentElement.dataset.theme = nextDarkMode ? 'dark' : 'light'
      flushSync(() => setIsDarkMode(nextDarkMode))
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reducedMotion) {
      applyTheme()
      return
    }

    // The new theme spreads in a circle from the switch until it covers the viewport.
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const rootStyle = document.documentElement.style
    rootStyle.setProperty('--theme-x', `${x}px`)
    rootStyle.setProperty('--theme-y', `${y}px`)
    rootStyle.setProperty('--theme-radius', `${radius}px`)
    document.startViewTransition(applyTheme)
  }

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light'
  }, [isDarkMode])

  useEffect(() => {
    const ids = ['involvements', 'expertise', 'projects', 'contact']


    const updateActiveSection = () => {
      const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0
      const scrollPosition = window.scrollY + headerHeight
      let currentSection = null
      ids.forEach(id => {
        const section = document.getElementById(id)
        if (section) {
          const offsetTop = section.offsetTop
          const offsetHeight = section.offsetHeight
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentSection = id
          }
        }
      })
      setActiveSection(currentSection)
    }
    window.addEventListener('scroll', updateActiveSection)
    return () => window.removeEventListener('scroll', updateActiveSection)
  }, [])


  return (
    <>
      <header className="site-header" >
        <a className="brand" href="#top" aria-label="Niilo Hanni home">
          NH
        </a>
        <nav aria-label="Main navigation">
          <a href="#involvements" aria-current={activeSection === 'involvements' ? 'page' : undefined}>Showcase</a>
          <a href="#expertise" aria-current={activeSection === 'expertise' ? 'page' : undefined}>Expertise &amp; skills</a>
          <a href="#projects" aria-current={activeSection === 'projects' ? 'page' : undefined}>Projects</a>
          <a href="#contact" aria-current={activeSection === 'contact' ? 'page' : undefined}>Contact</a>
        </nav>
        <button
          className="theme-switch"
          type="button"
          role="switch"
          aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
          aria-checked={isDarkMode}
          onClick={toggleTheme}
        >
          <span className="theme-switch__track" aria-hidden="true">
            <span className="theme-switch__knob" />
          </span>
          <span className="theme-switch__label">{isDarkMode ? 'Dark' : 'Light'}</span>
        </button>
        <div aria-hidden="true" className="scroll-progress" />
      </header>

      <Skydiving />
      <Clouds />
      <main id="top">
        <Hero />
        <Involvements involvements={involvements} />
        {/* <About /> */}
        <TechnicalExpertise expertiseAreas={expertiseAreas} skillGroups={skillGroups} />
        <Projects sections={projectSections} />
        <Experience experience={experience} />
        <Contact />
      </main>

      <footer>
        <p>© {currentYear} Niilo Hanni</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
