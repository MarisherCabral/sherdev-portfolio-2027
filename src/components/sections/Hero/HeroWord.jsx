// Hero wordmark component (the big SHER / DEV_ text)

export default function HeroWord({ growOnScroll = false, className = '', children }) {
  return (
    <div
      aria-hidden="true"
      data-reveal
      data-wordmark-scroll={growOnScroll || undefined}
      className={`type-hero [scale:var(--wordmark-scale,1)] [text-shadow:0_0_2rem_rgb(0_0_0/0.45)] ${className}`}
    >
      {children}
    </div>
  )
}
