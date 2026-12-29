// Loading screen: the SherDev mark, stacked in layers so it spins in 3D

const MARK = 'M83 0 L102.5 19.5 L63.5 19.5 Z M63.5 147.5 L102.5 147.5 L83 167 Z M0 84 L39.5 44.5 L39.5 68.5 L47.5 68.5 L47.5 77 L56 77 L56 85 L85 85 L85 93 L93 93 L93 131 L83.5 131 L83.5 139 L75 139 L75 110.5 L38 110.5 L38 121 L37 121 Z M166 83.5 L130 119.5 L130 93.5 L122 93.5 L122 85.5 L113 85.5 L113 77.5 L86 77.5 L86 68.5 L76 68.5 L76 36.5 L85 36.5 L85 27.5 L93 27.5 L93 48.5 L101 48.5 L101 56.5 L127 56.5 L127 44.5 Z'

export default function LogoLoader({ className = '' }) {
  return (
    <div role="status" className={`loader ${className}`}>
      <div aria-hidden="true" className="loader-mark">
        {Array.from({ length: 12 }, (_, i) => (
          <svg key={i} viewBox="0 0 166 167" fill={i === 0 || i === 11 ? '#f0c75e' : '#7a4ab0'} style={{ transform: `translateZ(${(i - 5.5) * 2}px)` }}>
            <path d={MARK} />
          </svg>
        ))}
      </div>
      <div aria-hidden="true" className="loader-bar" />
      <span className="sr-only">Loading SherDev</span>
    </div>
  )
}
