import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { useInViewport } from '@/hooks/useInViewport'
import { useReducedMotion } from '@/hooks/useMediaQuery'

const shapes = [
  { pos: [-1.1, 1.1, 0], color: '#8b5cf6', kind: 'box' },
  { pos: [1.15, 0.45, -0.5], color: '#ff9a4d', kind: 'torus' },
  { pos: [-0.35, -0.95, 0.4], color: '#ff66ae', kind: 'ico' },
  { pos: [1.3, -1.25, 0], color: '#3b82f6', kind: 'sphere' },
] as const

/** Small decorative cluster for the About section (desktop only). */
export default function FloatingObjects() {
  const wrap = useRef<HTMLDivElement>(null)
  const visible = useInViewport(wrap)
  const still = useReducedMotion()

  return (
    <div ref={wrap} className="h-full w-full" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 32 }}
        dpr={[1, 1.5]}
        frameloop={!visible ? 'never' : still ? 'demand' : 'always'}
        style={{ pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={1.8} />
        <pointLight position={[-4, -2, 3]} intensity={20} color="#ff66ae" />
        {shapes.map((s, i) => (
          <Float key={s.kind} speed={still ? 0 : 1.2 + i * 0.3} rotationIntensity={1.3} floatIntensity={1} position={[...s.pos]}>
            <mesh rotation={[0.5, 0.6, 0]}>
              {s.kind === 'box' && <boxGeometry args={[0.85, 0.85, 0.85]} />}
              {s.kind === 'torus' && <torusGeometry args={[0.55, 0.22, 24, 48]} />}
              {s.kind === 'ico' && <icosahedronGeometry args={[0.6, 0]} />}
              {s.kind === 'sphere' && <sphereGeometry args={[0.38, 32, 32]} />}
              <meshStandardMaterial color={s.color} metalness={0.4} roughness={0.25} flatShading={s.kind === 'ico'} />
            </mesh>
          </Float>
        ))}
      </Canvas>
    </div>
  )
}
