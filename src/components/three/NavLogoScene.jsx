// Navbar spinning 3D logo

'use client'

import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { NAV_LOGO } from '@/config/animation'
import { RENDER_QUALITY } from '@/config/performance'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import Logo3D from './Logo3D'
import LogoFlat from './LogoFlat'
import LogoLights from './LogoLights'
import SceneErrorBoundary from './SceneErrorBoundary'

const FULL_TURN = Math.PI * 2

function SpinningLogo({ isSpinning }) {
  const logo = useRef(null)

  useFrame((state, delta) => {
    if (isSpinning) {
      logo.current.rotation.y += (delta * FULL_TURN) / NAV_LOGO.secondsPerTurn
    }
  })

  return <Logo3D ref={logo} scale={NAV_LOGO.scale} />
}

export default function NavLogoScene() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <SceneErrorBoundary fallback={<LogoFlat />}>
      <Canvas
        dpr={[1, RENDER_QUALITY.maxPixelRatio]}
        frameloop={reducedMotion ? 'demand' : 'always'}
        camera={{ position: [0, 0, 4], fov: 30 }}
      >
        <LogoLights />
        <Suspense fallback={null}>
          <SpinningLogo isSpinning={!reducedMotion} />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  )
}
