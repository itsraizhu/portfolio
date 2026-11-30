import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Journey from './components/Journey'
import AchievementBanner from './components/AchievementBanner'
import FocusGrid from './components/FocusGrid'
import ProjectsSection from './components/ProjectsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        style={{
          backgroundColor: 'var(--green)',
          color: 'var(--green-ink)',
        }}
      >
        Langsung ke konten utama
      </a>

      <Navbar />

      <main id="konten-utama" className="flex-1">
        <Hero />
        <About />
        <Journey />
        <AchievementBanner />
        <FocusGrid />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
