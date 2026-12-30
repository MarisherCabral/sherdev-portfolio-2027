// One canvas that shows the scene a section asks for

'use client'

import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { GOLD } from './kit'
import SceneErrorBoundary from './SceneErrorBoundary'
import Flow from './scenes/Flow'
import Ladder from './scenes/Ladder'

// [scene, width, height, width on phones, height on phones] in 3D units
const SCENES = {
  ladder: [Ladder, 3.4, 3.9, 3.3, 3.9],
  flow: [Flow, 5.9, 5.9, 5.9, 5.9],
}

// Fits the scene to its box and tilts it with scroll and pointer
function Rig({ size, progressRef, still, children }) {
  const group = useRef(null)
  const view = useThree((s) => s.viewport)
  const narrow = view.aspect < 1
  const scale = Math.min(1.25, view.width / size[narrow ? 2 : 0], view.height / size[narrow ? 3 : 1])
  useFrame(({ pointer }) => {
    if (still) return
    const g = group.current
    g.rotation.y += ((0.5 - progressRef.current) * 0.3 + pointer.x * 0.12 - g.rotation.y) * 0.06
    g.rotation.x += (-pointer.y * 0.08 - g.rotation.x) * 0.06
  })
  return <group ref={group} scale={scale}>{children}</group>
}

export default function Scenes({ name, progressRef, value = 0, onPick }) {
  const still = usePrefersReducedMotion()
  const [Scene, ...size] = SCENES[name]
  return (
    <SceneErrorBoundary fallback={null}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 38 }}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <pointLight position={[-3, -2, 2]} intensity={12} color={GOLD} />
        <Rig size={size} progressRef={progressRef} still={still}>
          <Suspense fallback={null}>
            <Scene progressRef={progressRef} still={still} value={value} onPick={onPick} />
          </Suspense>
        </Rig>
      </Canvas>
    </SceneErrorBoundary>
  )
}
