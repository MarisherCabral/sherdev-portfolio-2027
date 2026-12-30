// Moves through `count` steps while the element scrolls past

'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollStep(count) {
  const ref = useRef(null)
  const [step, setStep] = useState(0)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 65%',
      end: 'bottom 60%',
      onUpdate: ({ progress }) => setStep(Math.min(count - 1, Math.floor(progress * count))),
    })
    return () => trigger.kill()
  }, [count])

  return [ref, step, setStep]
}
