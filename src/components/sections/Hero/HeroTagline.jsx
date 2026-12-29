// Hero tagline component (I BREAK THINGS... and the name tag)

import { hero } from '@/content/hero'
import Button from '@/components/ui/Button'

export default function HeroTagline({ className = '' }) {
  return (
    <div data-reveal className={`[text-shadow:0_1px_0.75rem_rgb(0_0_0/0.55)] ${className}`}>
      <p className="type-hero-tagline whitespace-nowrap uppercase">
        {hero.tagline.map((line) => (
          <span key={line.text} className={`block ${line.accent ? 'text-secondary' : ''}`}>
            {line.text}
          </span>
        ))}
      </p>

      <div className="mt-4 border-l-4 border-secondary pl-3">
        <p className="type-h3 text-secondary uppercase">{hero.nameTag.name}</p>
        <p className="type-body uppercase">{hero.nameTag.role}</p>
      </div>

      <div className="mt-4 flex gap-3">
        <Button href="#work">View projects</Button>
        <Button href="#contact" variant="outline">Contact me</Button>
      </div>
    </div>
  )
}
