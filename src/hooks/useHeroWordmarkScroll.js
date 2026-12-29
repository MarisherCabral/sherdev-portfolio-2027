// Hero wordmark scroll hook (SHER and DEV_ grow as you scroll, laptops and desktops only)

'use client'

import { useEffect } from 'react'
import { gsap } from '@/lib/gsap'
import { HERO_WORDMARK_SCROLL } from '@/config/animation'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

export function useHeroWordmarkScroll(heroRef) {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) return

    const media = gsap.matchMedia()

    media.add(`(min-width: ${HERO_WORDMARK_SCROLL.minScreenWidth}px)`, () => {
      const words = heroRef.current.querySelectorAll('[data-wordmark-scroll]')

      gsap.fromTo(
        words,
        { '--wordmark-scale': 1 },
        {
          '--wordmark-scale': HERO_WORDMARK_SCROLL.scale,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    })

    return () => media.revert()
  }, [heroRef, reducedMotion])
}
