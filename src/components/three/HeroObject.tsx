import { useEffect, useMemo, useRef } from 'react'
import type { MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

export interface SceneInput {
  /** pointer position in -1..1, updated from window events */
  pointer: MutableRefObject<{ x: number; y: number }>
  /** hero scroll progress 0..1, updated by ScrollTrigger */
  scroll: MutableRefObject<number>
}

const PALETTE = ['#7c3aed', '#3b82f6', '#22d3ee', '#ff66ae', '#ff9a4d', '#7c3aed'].map((c) => new THREE.Color(c))

/** Torus knot with a gradient baked into vertex colours (no textures). */
function useKnotGeometry(mobile: boolean) {
  const geometry = useMemo(() => {
    const g = new THREE.TorusKnotGeometry(1.12, 0.37, mobile ? 140 : 260, mobile ? 24 : 40, 2, 3)
    const pos = g.attributes.position
    const colors = new Float32Array(pos.count * 3)
    const c = new THREE.Color()
    for (let i = 0; i < pos.count; i++) {
      const t = ((Math.atan2(pos.getY(i), pos.getX(i)) + Math.PI) / (Math.PI * 2)) * (PALETTE.length - 1)
      const k = Math.min(Math.floor(t), PALETTE.length - 2)
      c.copy(PALETTE[k]).lerp(PALETTE[k + 1], t - k)
      colors.set([c.r, c.g, c.b], i * 3)
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return g
  }, [mobile])
  useEffect(() => () => geometry.dispose(), [geometry])
  return geometry
}

const satellites = [
  { pos: [-1.75, 1.75, 0.2], size: 0.34, color: '#ff9a4d', shape: 'ico' },
  { pos: [2, -1.35, 0.6], size: 0.3, color: '#ff66ae', shape: 'torus' },
  { pos: [1.85, 1.6, -0.8], size: 0.24, color: '#3b82f6', shape: 'sphere' },
  { pos: [-1.55, -1.65, 0.8], size: 0.26, color: '#a78bfa', shape: 'octa' },
] as const

function Satellite({ shape, size, color }: { shape: (typeof satellites)[number]['shape']; size: number; color: string }) {
  return (
    <mesh>
      {shape === 'ico' && <icosahedronGeometry args={[size, 0]} />}
      {shape === 'octa' && <octahedronGeometry args={[size, 0]} />}
      {shape === 'sphere' && <sphereGeometry args={[size, 32, 32]} />}
      {shape === 'torus' && <torusGeometry args={[size, size * 0.38, 24, 48]} />}
      <meshPhysicalMaterial color={color} metalness={0.45} roughness={0.2} clearcoat={1} flatShading={shape === 'ico' || shape === 'octa'} />
    </mesh>
  )
}

interface Props extends SceneInput {
  mobile: boolean
  still: boolean
  baseX: number
  scale: number
}

export function HeroObject({ pointer, scroll, mobile, still, baseX, scale }: Props) {
  const rig = useRef<THREE.Group>(null)
  const knot = useRef<THREE.Mesh>(null)
  const geometry = useKnotGeometry(mobile)

  useFrame((_, delta) => {
    if (still || !rig.current || !knot.current) return
    const dt = Math.min(delta, 0.05) // avoid jumps after a paused tab
    knot.current.rotation.y += dt * 0.22
    knot.current.rotation.x += dt * 0.07

    const g = rig.current
    const { x, y } = pointer.current
    const s = scroll.current
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, x * 0.35 + s * 1.6, 3, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -y * 0.22, 3, dt)
    g.position.x = THREE.MathUtils.damp(g.position.x, baseX + x * 0.18, 3, dt)
    g.position.y = THREE.MathUtils.damp(g.position.y, y * 0.12 + s * 1.4, 4, dt)
    const target = scale * (1 - s * 0.25)
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, target, 4, dt))
  })

  return (
    <group ref={rig} position={[baseX, 0, 0]} scale={scale}>
      <Float speed={still ? 0 : 1.4} rotationIntensity={0.25} floatIntensity={0.5}>
        <mesh ref={knot} geometry={geometry} rotation={[0.35, -0.4, 0]}>
          <meshPhysicalMaterial vertexColors metalness={0.35} roughness={0.16} clearcoat={1} clearcoatRoughness={0.1} iridescence={0.55} iridescenceIOR={1.35} envMapIntensity={1.15} />
        </mesh>
      </Float>
      {(mobile ? satellites.slice(0, 2) : satellites).map((s, i) => (
        <Float key={s.shape} speed={still ? 0 : 1.6 + i * 0.3} rotationIntensity={1.4} floatIntensity={1.1} position={[...s.pos]}>
          <Satellite shape={s.shape} size={s.size} color={s.color} />
        </Float>
      ))}
    </group>
  )
}
