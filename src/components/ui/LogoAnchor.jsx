// Logo anchor component (invisible box that tells the 3D logo where to sit)

export default function LogoAnchor({ name, className = '' }) {
  return <div aria-hidden="true" data-logo-anchor={name} className={className} />
}
