// GSH wordmark: cut letterforms leaning into the turn, with the road's centre line running through the H.
export default function Logo({ className = 'h-7' }) {
  return (
    <svg viewBox="0 0 214 44" className={className} role="img" aria-label="GSH">
      <g transform="translate(11 0) skewX(-14)">
        <g fill="#fff">
          <path d="M48 0H12L0 12v20l12 12h36V19H25v10h12v4H16l-5-5V16l5-5h32z" />
          <path transform="translate(57)" d="M48 0H10L0 10v8l9 9h25l3 3v1l-2 2H0v11h38l10-10v-8l-9-9H14l-3-3v-1l2-2h35z" />
          <path transform="translate(114)" d="M0 0h11.500v44H0zM36.500 0H48v44H36.500z" />
        </g>
        <path fill="#f36b21" d="M129.500 17.500h17v9h-17zM166 17.500h17v9h-17zM189 17.500h9v9h-9z" />
      </g>
    </svg>
  )
}
