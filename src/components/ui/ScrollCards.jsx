// A grid whose cards swing into place as you scroll; the ones mid-screen stand out

'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollCards({ as: Tag = 'ul', className, scatter, children }) {
  const list = useRef(null)

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      Array.from(list.current.children).forEach((card, i) => {
        const side = i % 2 ? 1 : -1
        // Scattered cards start from mixed directions and angles
        const from = scatter
          ? { x: ((i * 137) % 320) - 160, y: 60 + ((i * 89) % 160), rotate: ((i * 53) % 70) - 35, scale: 0.6 }
          : { x: side * 40, y: 90, rotate: 0, scale: 0.9 }
        gsap.fromTo(
          card,
          { ...from, opacity: 0, rotateY: side * -14, transformPerspective: 1000 },
          {
            opacity: 1, y: 0, x: 0, rotate: 0, rotateY: 0, scale: 1, ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 98%', end: 'top 68%', scrub: 0.6 },
          },
        )
        ScrollTrigger.create({ trigger: card, start: `top ${70 - (i % 3) * 7}%`, end: 'bottom 30%', toggleClass: 'is-active' })
      })
    })
    return () => media.revert()
  }, [children, scatter])

  return <Tag ref={list} className={className}>{children}</Tag>
}
