// Hero intro animation hook (fades the hero text in on page load)

'use client'

import { useEffect } from 'react'
import { animate, stagger } from 'animejs'
import { HERO_INTRO } from '@/config/animation'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

export function useHeroIntro(heroRef) {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) return

    const blocks = heroRef.current.querySelectorAll('[data-reveal]')

    const animation = animate(blocks, {
      opacity: [0, 1],
      translateY: [HERO_INTRO.distance, 0],
      duration: HERO_INTRO.duration,
      delay: stagger(HERO_INTRO.stagger, { start: HERO_INTRO.startDelay }),
      ease: HERO_INTRO.ease,
    })

    return () => animation.revert()
  }, [heroRef, reducedMotion])
}
