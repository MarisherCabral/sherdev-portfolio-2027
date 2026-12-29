// Hero list component (IDX label and the list at the bottom-left)

import { hero } from '@/content/hero'

export default function HeroIndexList({ className = '' }) {
  return (
    <div
      data-reveal
      className={`flex items-end gap-4 [text-shadow:0_1px_0.75rem_rgb(0_0_0/0.55)] lg:gap-6 ${className}`}
    >
      <p className="type-body leading-tight uppercase">
        <span className="block">{hero.index.label}</span>
        <strong className="block text-secondary">{hero.index.year}</strong>
      </p>

      <ul className="border-l-4 border-ink/30 pl-4">
        {hero.list.map((item) => (
          <li key={item} className="type-h3 uppercase">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
