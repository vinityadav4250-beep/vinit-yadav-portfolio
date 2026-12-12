import { useEffect, useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Loader } from '@/components/layout/Loader'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Experience } from '@/components/sections/Experience'
import { Certifications } from '@/components/sections/Certifications'
import { Contact } from '@/components/sections/Contact'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { ScrollTrigger, prefersReducedMotion } from '@/lib/gsap'
import { scrollToSection } from '@/lib/scroll'

export default function App() {
  const [ready, setReady] = useState(false)
  useSmoothScroll()

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (location.hash.length <= 1) window.scrollTo(0, 0)

    let alive = true
    const wait = new Promise((r) => setTimeout(r, prefersReducedMotion() ? 0 : 450))
    Promise.all([wait, document.fonts?.ready]).then(() => {
      if (!alive) return
      setReady(true)
      ScrollTrigger.refresh()
      if (location.hash.length > 1) scrollToSection(location.hash)
    })
    return () => {
      alive = false
    }
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-navy-950"
      >
        Skip to content
      </a>
      <Loader done={ready} />
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
