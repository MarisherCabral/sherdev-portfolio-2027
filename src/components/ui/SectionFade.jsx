// Section fade component (smooth fade to black at the bottom of a section)

export default function SectionFade({
  start = '0%',
  end = '100%',
  color = 'var(--color-night)',
  className = '',
}) {
  return (
    <div
      aria-hidden="true"
      className={`fade-to-color pointer-events-none absolute inset-0 ${className}`}
      style={{ '--fade-start': start, '--fade-end': end, '--fade-color': color }}
    />
  )
}
