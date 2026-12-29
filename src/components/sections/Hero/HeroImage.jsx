// Hero photo component

import Image from 'next/image'
import { hero } from '@/content/hero'

export default function HeroImage() {
  return (
    <div className="hero-image-fade pointer-events-none absolute inset-x-0 top-0 -bottom-[var(--hero-fade-tail)] z-0 overflow-hidden">
      <div className="absolute inset-x-0 top-0 bottom-[var(--hero-fade-tail)]">
        <div className="absolute left-[var(--hero-image-x)] top-[var(--hero-image-top)] h-[var(--hero-image-height)] -translate-x-[var(--hero-image-person-x)] -translate-y-[var(--hero-image-person-top)]">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            preload
            sizes="(min-width: 1024px) 110vw, 150vw"
            className="h-full w-auto max-w-none"
          />
        </div>
      </div>
    </div>
  )
}
