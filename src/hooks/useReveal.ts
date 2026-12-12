import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

/*
 * Explicit start AND end values: a plain gsap.from() reads the end state from the DOM, which is wrong
 * when the element has a CSS transition and effects run twice (React StrictMode).
 * Inline styles are cleared afterwards so CSS hover transforms work again.
 */
const hidden = (y: number) => ({ y, autoAlpha: 0, transition: 'none' })
const shown = { y: 0, autoAlpha: 1, ease: 'power3.out', clearProps: 'transform,opacity,visibility,transition' }

/**
 * Scroll reveals driven by data attributes inside `ref`:
 *  - [data-reveal]           fades and rises when it enters the viewport
 *  - [data-reveal-group]     its [data-reveal-item] children stagger in together
 * Elements are only hidden by GSAP, so content stays visible without JS or with reduced motion.
 */
export function useReveal(ref: RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, hidden(40), { ...shown, duration: 0.9, scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })
      gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
        gsap.fromTo(group.querySelectorAll('[data-reveal-item]'), hidden(34), {
          ...shown,
          duration: 0.8,
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
        })
      })
    }, ref)

    return () => ctx.revert()
  }, [ref])
}
