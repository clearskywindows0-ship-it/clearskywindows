// Redrawn from the supplied logo: rounded window, four panes, sun top-left, glints bottom-right.
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#102A43" />
      <rect x="10" y="10" width="44" height="44" rx="8" fill="none" stroke="#fff" strokeWidth="4" />
      <path d="M32 10v44M10 32h44" stroke="#fff" strokeWidth="4" />
      <circle cx="21" cy="21" r="5.5" fill="#F5C04A" />
      <path d="M41 47l7-8M45 49l5-5" stroke="#BFE0F5" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export default function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <LogoMark />
      <span className="logo__text">
        <span className="logo__name">Clear Sky</span>
        <span className="logo__sub">Windows</span>
      </span>
    </span>
  )
}
