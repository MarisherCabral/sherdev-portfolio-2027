// 3D playground: the logo and shapes follow the pointer. Click a shape to recolor it.

'use client'

import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { RENDER_QUALITY } from '@/config/performance'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import Logo3D from './Logo3D'
import LogoLights from './LogoLights'
import SceneErrorBoundary from './SceneErrorBoundary'

const COLORS = ['#d9a514', '#8b4fc4', '#f0c75e', '#e9e0f0']
const SHAPES = [
  { kind: 'torusGeometry', args: [0.35, 0.14, 24, 48], position: [-2, 0.8, 0] },
  { kind: 'icosahedronGeometry', args: [0.45], position: [2, 0.9, -0.5] },
  { kind: 'boxGeometry', args: [0.6, 0.6, 0.6], position: [-1.7, -0.9, 0.3] },
  { kind: 'coneGeometry', args: [0.35, 0.7, 32], position: [1.8, -0.8, 0.4] },
]

function Shape({ kind: Kind, args, position, start, still }) {
  const mesh = useRef(null)
  const [color, setColor] = useState(start)
  useFrame((state, delta) => {
    if (still) return
    mesh.current.rotation.x += delta * 0.4
    mesh.current.rotation.y += delta * 0.5
    mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.15
  })
  return (
    <mesh ref={mesh} position={position} onClick={() => setColor((c) => (c + 1) % COLORS.length)}>
      <Kind args={args} />
      <meshStandardMaterial color={COLORS[color]} roughness={0.35} metalness={0.2} flatShading />
    </mesh>
  )
}

function World({ still }) {
  const group = useRef(null)
  const fit = useThree((s) => Math.min(1, s.viewport.width / 5.2))
  useFrame(({ pointer }) => {
    if (still) return
    group.current.rotation.y += (pointer.x * 0.6 - group.current.rotation.y) * 0.06
    group.current.rotation.x += (-pointer.y * 0.35 - group.current.rotation.x) * 0.06
  })
  return (
    <group ref={group} scale={fit}>
      <Suspense fallback={null}>
        <Logo3D scale={1.7} />
      </Suspense>
      {SHAPES.map((shape, i) => (
        <Shape key={shape.kind} {...shape} start={i} still={still} />
      ))}
    </group>
  )
}

export default function PlaygroundScene({ active }) {
  const still = usePrefersReducedMotion()
  return (
    <SceneErrorBoundary fallback={null}>
      <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, RENDER_QUALITY.maxPixelRatio]} camera={{ position: [0, 0, 6], fov: 35 }}>
        <LogoLights />
        <World still={still} />
      </Canvas>
    </SceneErrorBoundary>
  )
}
