// Hero guide lines component (001 to 004 columns)

import { hero } from '@/content/hero'

export default function HeroPhases({ className = '' }) {
  return (
    <ul
      data-reveal
      className={`grid grid-cols-4 [text-shadow:0_1px_8px_rgb(0_0_0/0.6)] lg:flex lg:justify-between ${className}`}
    >
      {hero.phases.map((phase) => (
        <li
          key={phase.number}
          className="flex flex-col justify-between border-l border-ink/25 pl-1.5 text-[0.625rem] leading-none lg:w-[9.5%] lg:min-w-32 lg:pl-3 lg:text-body"
        >
          <span>{phase.number}</span>
          <span className="uppercase">
            {phase.prefix}/<strong>{phase.name}</strong>
          </span>
        </li>
      ))}
    </ul>
  )
}
