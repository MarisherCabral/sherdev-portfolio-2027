// The section is pulled up into place as you scroll to it

'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function PullUp({ children }) {
  const track = useRef(null)
  const card = useRef(null)

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        card.current,
        // Shorter pull on phones
        { y: () => window.innerHeight * (window.innerWidth < 768 ? 0.18 : 0.35) },
        {
          y: 0, ease: 'power1.out',
          scrollTrigger: { trigger: track.current, start: 'top bottom', end: 'top 20%', scrub: 0.5, invalidateOnRefresh: true },
        },
      )
    })
    return () => media.revert()
  }, [])

  return (
    <div ref={track} className="bg-page">
      <div ref={card}>{children}</div>
    </div>
  )
}
