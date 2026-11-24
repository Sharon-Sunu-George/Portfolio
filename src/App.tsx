import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { AboutSection } from './components/AboutSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ToolkitSection } from './components/ToolkitSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import './App.css'

export function App() {
  return (
    <div className="site-shell" id="top">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <ToolkitSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
