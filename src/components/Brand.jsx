import { Link } from 'react-router-dom'

export default function Brand({ light = false }) {
  const logo = light
    ? '/banatul-athar-logo-white.png.png'
    : '/banatul-athar-logo.webp.png'

  return (
    <Link
      to="/"
      className={`brand-lockup ${light ? 'brand-light' : ''}`}
      aria-label="Banātul Athar Society home"
    >
      <img
        src={logo}
        alt="BANĀTUL ATHAR SOCIETY"
        className="brand-logo"
      />
    </Link>
  )
}