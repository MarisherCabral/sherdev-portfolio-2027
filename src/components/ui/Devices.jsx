// One project screen shown on a laptop and a phone

export default function Devices({ project, shot = 0, lazy = false }) {
  const loading = lazy ? 'lazy' : undefined
  return (
    <span className="devices">
      <span className="laptop">
        <img src={project.images[shot]} alt={`${project.title} on a laptop, screen ${shot + 1}`} loading={loading} />
      </span>
      <span className="phone">
        <img src={project.mobile[shot]} alt={`${project.title} on a phone, screen ${shot + 1}`} loading={loading} />
      </span>
    </span>
  )
}
