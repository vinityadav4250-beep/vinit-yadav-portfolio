import { ContactShadows, Environment, Lightformer } from '@react-three/drei'

/** Procedural studio lighting (no HDR download) plus an optional soft contact shadow. */
export function EnvironmentSetup({ mobile, shadowX = 0 }: { mobile: boolean; shadowX?: number }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} />
      <pointLight position={[-5, -1, 3]} intensity={30} color="#ff66ae" />
      <pointLight position={[5, -3, 2]} intensity={24} color="#3b82f6" />
      <Environment resolution={mobile ? 128 : 256} frames={1}>
        <Lightformer form="ring" intensity={3} color="#a78bfa" position={[-4, 2, 3]} scale={3} />
        <Lightformer form="rect" intensity={2.5} color="#ff9a4d" position={[4, 0, 2]} scale={[2, 4, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, 5, -2]} scale={[8, 2, 1]} />
        <Lightformer form="circle" intensity={2} color="#3b82f6" position={[0, -4, 3]} scale={3} />
      </Environment>
      {!mobile && (
        <ContactShadows position={[shadowX, -2.45, 0]} opacity={0.55} scale={9} blur={2.8} far={4} resolution={256} frames={1} color="#1a0b3a" />
      )}
    </>
  )
}
