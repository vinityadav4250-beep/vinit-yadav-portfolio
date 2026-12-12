import type Lenis from 'lenis'

let lenis: Lenis | null = null
export const setLenis = (instance: Lenis | null) => {
  lenis = instance
}
export const getLenis = () => lenis

const NAV_OFFSET = -72

/** Smooth-scroll to "#section". Falls back to native scrolling without Lenis. */
export function scrollToSection(href: string) {
  const id = href.replace('#', '')
  const el = id === 'home' ? null : document.getElementById(id)
  if (id !== 'home' && !el) return

  if (lenis) {
    lenis.scrollTo(el ?? 0, { offset: el ? NAV_OFFSET : 0, duration: 1.2 })
  } else {
    const top = el ? el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET : 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  }
  history.replaceState(null, '', id === 'home' ? location.pathname : `#${id}`)
}
