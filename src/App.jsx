import { useEffect } from 'react'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import Navbar from './components/layout/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Footer from './components/layout/Footer'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

function App() {
  useSmoothScroll()

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
  }, [])

  return (
    <div className="bg-white relative">
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Projects/>
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App