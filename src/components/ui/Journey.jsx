// Growth ladder: scrolling climbs it, or click a rung

'use client'

import { useScrollStep } from '@/hooks/useScrollStep'

const STEPS = ['Education', 'Internship', 'Freelance experience', 'Personal projects', 'Professional growth']

export default function Journey() {
  const [ref, step, setStep] = useScrollStep(STEPS.length)
  return (
    <div ref={ref} className="ladder-box">
      <ol className="ladder">
        {STEPS.map((label, i) => (
          <li key={label}>
            <button type="button" aria-current={i === step ? 'step' : undefined} data-done={i < step || undefined} onClick={() => setStep(i)} className="rung">
              {label}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
