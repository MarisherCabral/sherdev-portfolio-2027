// 3D logo scroll animation hook (links the travelling logo to the scrollbar)

'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { LOGO_ANCHORS, LOGO_JOURNEY } from '@/config/animation'

export function useLogoScrollJourney() {
  const journey = useRef({ travel: 0, spin: 0 })
  const [isOnScreen, setIsOnScreen] = useState(true)

  useEffect(() => {
    const endAnchor = document.querySelector(LOGO_ANCHORS.end)
    if (!endAnchor) return

    const timeline = gsap.timeline({
      scrollTrigger: {
        start: 0,
        endTrigger: endAnchor,
        end: LOGO_JOURNEY.endPosition,
        scrub: LOGO_JOURNEY.scrubSmoothing,
      },
    })

    timeline
      .to(journey.current, { travel: 1, ease: LOGO_JOURNEY.travelEase }, 0)
      .to(journey.current, { spin: 1, ease: LOGO_JOURNEY.spinEase }, 0)

    const updateVisibility = (self) => setIsOnScreen(self.progress < 1)

    const visibility = ScrollTrigger.create({
      start: 0,
      endTrigger: endAnchor,
      end: 'bottom+=300 top',
      onUpdate: updateVisibility,
      onRefresh: updateVisibility,
    })

    return () => {
      timeline.scrollTrigger.kill()
      timeline.kill()
      visibility.kill()
    }
  }, [])

  return { journey, isOnScreen }
}
