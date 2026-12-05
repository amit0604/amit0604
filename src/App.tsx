import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Practice } from './components/Practice'
import { Process } from './components/Process'
import { SmoothScroll } from './components/SmoothScroll'
import { Work } from './components/Work'
import { ThemeProvider } from './hooks/ThemeProvider'
import { useThemeContext } from './hooks/useThemeContext'

function Site() {
  const { theme, toggle } = useThemeContext()

  return (
    <SmoothScroll>
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <Header theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <Work />
        <About />
        <Process />
        <Practice />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Site />
    </ThemeProvider>
  )
}
