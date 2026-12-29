// Travelling 3D logo (moves from the hero into the About section on scroll)

'use client'

import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'
import { LOGO_ANCHORS, LOGO_JOURNEY } from '@/config/animation'
import { RENDER_QUALITY } from '@/config/performance'
import { useLogoScrollJourney } from '@/hooks/useLogoScrollJourney'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import AdaptiveQuality from './AdaptiveQuality'
import Logo3D from './Logo3D'
import LogoLights from './LogoLights'
import SceneErrorBoundary from './SceneErrorBoundary'

const FULL_TURN = Math.PI * 2

function TravellingLogo({ journey }) {
  const logo = useRef(null)
  const anchors = useRef(null)
  const appear = useRef(0)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    anchors.current = {
      start: document.querySelector(LOGO_ANCHORS.start),
      end: document.querySelector(LOGO_ANCHORS.end),
    }
  }, [])

  useFrame((state, delta) => {
    if (!anchors.current?.start || !anchors.current?.end) return

    const { travel, spin } = journey.current
    const from = anchors.current.start.getBoundingClientRect()
    const to = anchors.current.end.getBoundingClientRect()

    const centerX = MathUtils.lerp(from.left + from.width / 2, to.left + to.width / 2, travel)
    const centerY = MathUtils.lerp(from.top + from.height / 2, to.top + to.height / 2, travel)
    const sizeInPixels = MathUtils.lerp(from.height, to.height, travel)

    appear.current = reducedMotion
      ? 1
      : MathUtils.damp(appear.current, 1, LOGO_JOURNEY.appearSpeed, delta)

    const time = state.clock.elapsedTime
    const float = reducedMotion
      ? 0
      : Math.sin(time * LOGO_JOURNEY.floatSpeed) * LOGO_JOURNEY.floatDistance
    const sway = reducedMotion
      ? 0
      : Math.sin(time * LOGO_JOURNEY.swaySpeed) * LOGO_JOURNEY.swayAngle

    const pixelsPerUnit = state.viewport.factor
    logo.current.position.set(
      (centerX - state.size.width / 2) / pixelsPerUnit,
      (state.size.height / 2 - centerY + float) / pixelsPerUnit,
      0
    )
    logo.current.scale.setScalar((sizeInPixels / pixelsPerUnit) * appear.current)

    if (reducedMotion) {
      logo.current.rotation.set(0, 0, 0)
    } else {
      logo.current.rotation.set(
        spin * LOGO_JOURNEY.turnsX * FULL_TURN,
        spin * LOGO_JOURNEY.turnsY * FULL_TURN + sway,
        Math.sin(spin * Math.PI) * LOGO_JOURNEY.tiltZ
      )
    }
  })

  return <Logo3D ref={logo} scale={0} />
}

export default function TravellingLogoScene() {
  const { journey, isOnScreen } = useLogoScrollJourney()

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40">
      <SceneErrorBoundary>
        <Canvas
          dpr={[1, RENDER_QUALITY.maxPixelRatio]}
          frameloop={isOnScreen ? 'always' : 'never'}
          camera={{ position: [0, 0, 10], fov: 30 }}
          resize={{ scroll: false }}
          style={{ pointerEvents: 'none' }}
        >
          <LogoLights />
          <AdaptiveQuality />
          <Suspense fallback={null}>
            <TravellingLogo journey={journey} />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  )
}
