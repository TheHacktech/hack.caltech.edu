interface HeroSaturnProps {
  openInquiry: () => void;
}

/** A faceted ringed planet in the wallpaper's palette; the whole drawing opens the inquiry form. */
export function HeroSaturn({ openInquiry }: HeroSaturnProps) {
  return (
    <button
      type="button"
      className="hero-saturn"
      aria-haspopup="dialog"
      aria-controls="application-modal"
      onClick={openInquiry}
    >
      <svg viewBox="0 0 340 240" aria-hidden="true" focusable="false">
        <g className="saturn-shapes" transform="rotate(-12 170 120)">
          {/* Far side of the ring */}
          <polygon points="8,120 17.8,106.3 64.8,111.4 58,120" fill="#ece3cc" />
          <polygon points="17.8,106.3 45.9,94.3 84.2,103.9 64.8,111.4" fill="#f8f1dd" />
          <polygon points="45.9,94.3 89,85.4 114,98.3 84.2,103.9" fill="#ece3cc" />
          <polygon points="89,85.4 141.9,80.6 150.6,95.4 114,98.3" fill="#ece3cc" />
          <polygon points="141.9,80.6 198.1,80.6 189.4,95.4 150.6,95.4" fill="#a9a7b8" />
          <polygon points="198.1,80.6 251,85.4 226,98.3 189.4,95.4" fill="#a9a7b8" />
          <polygon points="251,85.4 294.1,94.3 255.8,103.9 226,98.3" fill="#8f8fa6" />
          <polygon points="294.1,94.3 322.2,106.3 275.2,111.4 255.8,103.9" fill="#8f8fa6" />
          <polygon points="322.2,106.3 332,120 282,120 275.2,111.4" fill="#77789a" />
          {/* Banded globe with its night side */}
          <polygon points="170,30 170,30 221.2,46 118.8,46" fill="#f6e8c0" />
          <polygon points="118.8,46 221.2,46 243.5,68 96.5,68" fill="#f0dcae" />
          <polygon points="96.5,68 243.5,68 255.5,92 84.5,92" fill="#dcb682" />
          <polygon points="84.5,92 255.5,92 259.8,114 80.2,114" fill="#ecd6a2" />
          <polygon points="80.2,114 259.8,114 258.2,138 81.8,138" fill="#c98a5a" />
          <polygon points="81.8,138 258.2,138 249.6,162 90.4,162" fill="#e6cb96" />
          <polygon points="90.4,162 249.6,162 233.3,184 106.7,184" fill="#b9774e" />
          <polygon points="106.7,184 233.3,184 211.2,200 128.8,200" fill="#d9b27c" />
          <polygon points="128.8,200 211.2,200 170,210 170,210" fill="#c49a68" />
          <polygon points="170,30 221.2,46 243.5,68 255.5,92 259.8,114 258.2,138 249.6,162 233.3,184 211.2,200 170,210 180,210 175.5,200 197.7,184 186.3,162 204.7,138 189.1,114 203.9,92 184.6,68 194.3,46 164,30" fill="#1d2350" opacity="0.3" />
          {/* Near side of the ring */}
          <polygon points="332,120 322.2,133.7 275.2,128.6 282,120" fill="#77789a" />
          <polygon points="322.2,133.7 294.1,145.7 255.8,136.1 275.2,128.6" fill="#8f8fa6" />
          <polygon points="294.1,145.7 251,154.6 226,141.7 255.8,136.1" fill="#8f8fa6" />
          <polygon points="251,154.6 198.1,159.4 189.4,144.6 226,141.7" fill="#a9a7b8" />
          <polygon points="198.1,159.4 141.9,159.4 150.6,144.6 189.4,144.6" fill="#a9a7b8" />
          <polygon points="141.9,159.4 89,154.6 114,141.7 150.6,144.6" fill="#ece3cc" />
          <polygon points="89,154.6 45.9,145.7 84.2,136.1 114,141.7" fill="#ece3cc" />
          <polygon points="45.9,145.7 17.8,133.7 64.8,128.6 84.2,136.1" fill="#f8f1dd" />
          <polygon points="17.8,133.7 8,120 58,120 64.8,128.6" fill="#ece3cc" />
        </g>
      </svg>
      <span className="saturn-label">
        <span>I'm a</span> <span>Sponsor/<wbr />Judge</span>
      </span>
    </button>
  );
}
