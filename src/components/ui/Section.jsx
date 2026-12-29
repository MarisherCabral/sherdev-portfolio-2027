// Section wrapper component (standard spacing and width for page sections)

export default function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`relative px-gutter py-section ${className}`}>
      <div className="mx-auto w-full max-w-content">{children}</div>
    </section>
  )
}
