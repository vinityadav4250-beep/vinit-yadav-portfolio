import { useEffect, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { useInViewport } from '@/hooks/useInViewport'
import { useIsMobile, useReducedMotion } from '@/hooks/useMediaQuery'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { EnvironmentSetup } from './EnvironmentSetup'
import { HeroObject } from './HeroObject'
import type { SceneInput } from './HeroObject'

function Composition({ mobile, still, ...input }: SceneInput & { mobile: boolean; still: boolean }) {
  const { viewport, size, invalidate } = useThree()
  const wide = size.width >= 1024
  // desktop: sculpture sits right of the headline; smaller screens: centred in its own box
  const baseX = wide ? viewport.width * 0.245 : 0
  const scale = wide ? Math.min(0.86, viewport.width / 10.6) : Math.min(1, viewport.width / 5.2, viewport.height / 4.6)

  useEffect(() => invalidate(), [baseX, scale, invalidate])

  return (
    <>
      <EnvironmentSetup mobile={mobile} shadowX={baseX} />
      <HeroObject {...input} mobile={mobile} still={still} baseX={baseX} scale={scale} />
    </>
  )
}

/** The hero WebGL canvas. Lazy-loaded so Three.js never blocks the first paint. */
export default function Scene({ onReady }: { onReady: () => void }) {
  const wrap = useRef<HTMLDivElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const scroll = useRef(0)
  const visible = useInViewport(wrap)
  const mobile = useIsMobile()
  const still = useReducedMotion()

  useEffect(() => {
    if (still) return
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: -((e.clientY / window.innerHeight) * 2 - 1) }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => (scroll.current = self.progress),
      })
    })
    return () => {
      window.removeEventListener('pointermove', onMove)
      ctx.revert()
    }
  }, [still])

  return (
    <div ref={wrap} className="h-full w-full" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 30 }}
        dpr={[1, mobile ? 1.5 : 2]}
        frameloop={!visible ? 'never' : still ? 'demand' : 'always'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
        onCreated={onReady}
      >
        <Composition pointer={pointer} scroll={scroll} mobile={mobile} still={still} />
      </Canvas>
    </div>
  )
}
