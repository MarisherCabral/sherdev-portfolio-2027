// Theme switcher, back to top, navbar backdrop, desktop cursor

'use client'

import { useEffect, useRef, useState } from 'react'
import Effects from './Effects'

export default function Extras() {
  const [scrolled, setScrolled] = useState(false)
  const dot = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.6
      setScrolled(past)
      document.documentElement.toggleAttribute('data-scrolled', past)
    }
    const still = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches
    let card
    const tilt = (target, e) => {
      const next = still ? null : target.closest?.('.tilt')
      if (card && card !== next) card.style.transform = ''
      card = next
      if (!card) return
      const box = card.getBoundingClientRect()
      const x = (e.clientX - box.left) / box.width - 0.5
      const y = (e.clientY - box.top) / box.height - 0.5
      card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`
    }
    const onMove = (e) => {
      tilt(e.target, e)
      if (!dot.current) return
      const hot = e.target.closest?.('a, button')
      dot.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(${hot ? 2 : 1})`
      dot.current.style.opacity = 1
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  function toggleTheme() {
    const root = document.documentElement
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch {}
  }

  return (
    <>
      <Effects />
      <div ref={dot} aria-hidden="true" className="cursor-dot" />
      <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:flex-row">
        <button type="button" onClick={toggleTheme} aria-label="Switch theme" title="Switch theme" className="float-button icon-button">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="8" />
            <path d="M12 4a8 8 0 010 16z" fill="currentColor" />
          </svg>
        </button>
        {scrolled && (
          <a href="#top" aria-label="Back to top" title="Back to top" className="float-button icon-button">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        )}
      </div>
    </>
  )
}
