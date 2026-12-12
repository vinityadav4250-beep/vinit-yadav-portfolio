import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

/** True while the element is on screen; used to pause WebGL rendering off-screen. */
export function useInViewport(ref: RefObject<Element>, rootMargin = '100px') {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, rootMargin])
  return visible
}
