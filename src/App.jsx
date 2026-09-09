import CinematicIntro from './components/CinematicIntro'
import HoloBackground from './components/HoloBackground'
import StarField from './components/StarField'
import Navbar from './components/Navbar'
import TransitionOverlay from './components/TransitionOverlay'
import SectionReveal from './components/SectionReveal'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="relative min-h-screen font-body text-space-text">
      <CinematicIntro />
      <HoloBackground />
      <StarField />
      <Navbar />
      <TransitionOverlay />
      <main className="relative z-10">
        <SectionReveal>
          <Hero />
        </SectionReveal>
        <SectionReveal>
          <About />
        </SectionReveal>
        <SectionReveal>
          <Portfolio />
        </SectionReveal>
        <SectionReveal>
          <Contact />
        </SectionReveal>
      </main>
    </div>
  )
}
