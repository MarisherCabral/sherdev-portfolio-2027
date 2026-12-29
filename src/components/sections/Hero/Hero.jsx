// Hero section

'use client'

import { useRef } from 'react'
import { hero } from '@/content/hero'
import { useHeroIntro } from '@/hooks/useHeroIntro'
import { useHeroWordmarkScroll } from '@/hooks/useHeroWordmarkScroll'
import LogoAnchor from '@/components/ui/LogoAnchor'
import SectionFade from '@/components/ui/SectionFade'
import HeroImage from './HeroImage'
import HeroIndexList from './HeroIndexList'
import HeroPhases from './HeroPhases'
import HeroTagline from './HeroTagline'
import HeroWord from './HeroWord'

export default function Hero() {
  const heroRef = useRef(null)
  useHeroIntro(heroRef)
  useHeroWordmarkScroll(heroRef)

  return (
    <section ref={heroRef} id="top" className="relative z-10 overflow-x-clip">
      <div
        aria-hidden="true"
        className="bg-hero absolute inset-x-0 top-0 -bottom-[var(--hero-fade-tail)] z-0"
      />

      <HeroImage />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-[calc(var(--hero-fade-tail)+1px)] z-0"
      >
        <div className="bg-grain absolute inset-0" />
        <SectionFade start="var(--hero-fade-start)" end="calc(100% - 1px)" />
      </div>

      <div className="@container relative z-10 flex min-h-svh flex-col gap-6 px-gutter pt-[calc(var(--spacing-nav)+1rem)] pb-gutter lg:justify-between lg:gap-4 lg:pt-nav">
        <h1 className="sr-only">{hero.wordmark.accessibleName}</h1>

        <div className="lg:flex lg:items-start lg:justify-between">
          <HeroWord growOnScroll className="hidden origin-top-left lg:block">
            {hero.wordmark.top}
          </HeroWord>
          <HeroTagline />
        </div>

        <div className="relative flex flex-col gap-5">
          <LogoAnchor
            name="hero"
            className="size-[var(--hero-logo-size)] text-hero lg:absolute lg:inset-0 lg:m-auto"
          />
          <div className="relative py-6 text-hero lg:h-[var(--hero-logo-size)] lg:py-0">
            <HeroPhases className="absolute inset-0" />
            <HeroWord className="text-center lg:hidden">
              {hero.wordmark.top}
              {hero.wordmark.bottom}
            </HeroWord>
          </div>
        </div>

        <div className="mt-auto lg:mt-0 lg:flex lg:items-end lg:justify-between">
          <HeroIndexList className="lg:mb-14" />
          <HeroWord
            growOnScroll
            className="hidden shrink-0 origin-bottom-right self-end pb-[0.1em] lg:block"
          >
            {hero.wordmark.bottom}
          </HeroWord>
        </div>
      </div>
    </section>
  )
}
