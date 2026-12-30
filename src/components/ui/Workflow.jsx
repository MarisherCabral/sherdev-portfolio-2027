// Process steps beside a loop of nodes; scrolling lights them one by one

'use client'

import { process } from '@/content/portfolio'
import { useScrollStep } from '@/hooks/useScrollStep'

// Six points around a circle, as percentages of the box
const SPOTS = [[50, 14], [81, 32], [81, 68], [50, 86], [19, 68], [19, 32]]

export default function Workflow() {
  const [ref, active, setActive] = useScrollStep(process.length)

  return (
    <div ref={ref} className="mt-8 grid items-center gap-6 lg:grid-cols-2">
      <div aria-hidden="true" className="flow-box">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
          {SPOTS.map(([x, y], i) => {
            const [nx, ny] = SPOTS[(i + 1) % SPOTS.length]
            return <line key={i} x1={x} y1={y} x2={nx} y2={ny} className={i < active ? 'flow-line lit' : 'flow-line'} />
          })}
        </svg>
        {process.map(([title], i) => (
          <button key={title} type="button" tabIndex={-1} onClick={() => setActive(i)} style={{ left: `${SPOTS[i][0]}%`, top: `${SPOTS[i][1]}%` }} data-state={i === active ? 'on' : i < active ? 'done' : 'off'} className="node">
            {title}
          </button>
        ))}
      </div>
      <ol className="grid gap-2">
        {process.map(([title, text], i) => (
          <li key={title}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="step">
              <span className="step-number">{i + 1}</span>
              <span>
                <strong className="type-h3 text-head block">{title}</strong>
                <span>{text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
