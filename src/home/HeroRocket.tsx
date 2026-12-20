import { applicationPortalUrl } from './content';
import { trackApplyClick } from './productionAnalytics';

/** A faceted rocket in the wallpaper's palette; the whole drawing is the apply link. */
export function HeroRocket() {
  return (
    <a
      href={applicationPortalUrl}
      className="hero-rocket"
      onClick={() => trackApplyClick('hero')}
    >
      <svg viewBox="0 0 200 270" aria-hidden="true" focusable="false">
        <g className="rocket-flame">
          <g className="rocket-flame-flicker">
            <polygon points="74,260 126,260 119,300 108,352 100,328 93,346 82,300" fill="#f2b765" />
            <polygon points="82,260 118,260 111,298 101,330 90,298" fill="#f9dc98" />
            <polygon points="90,260 110,260 105,288 100,306 95,288" fill="#fffbe8" />
          </g>
        </g>
        <g className="rocket-shapes">
          {/* Side fins */}
          <polygon points="58,170 16,246 16,268" fill="#ff8a47" />
          <polygon points="58,170 16,268 62,232" fill="#e9642a" />
          <polygon points="142,170 184,246 184,268" fill="#d2501f" />
          <polygon points="142,170 184,268 138,232" fill="#a93a14" />
          {/* Nozzle */}
          <polygon points="76,240 108,240 108,262 70,262" fill="#4a527f" />
          <polygon points="108,240 124,240 130,262 108,262" fill="#2a3058" />
          {/* Body: lit face, highlight, and shaded face */}
          <polygon points="64,78 108,78 108,240 64,240 50,150" fill="#ece3cc" />
          <polygon points="64,78 86,78 74,150 50,150" fill="#f8f1dd" />
          <polygon points="108,78 136,78 150,150 136,240 108,240" fill="#a9a7b8" />
          <polygon points="61.2,222 108,222 108,240 64,240" fill="#3b4379" />
          <polygon points="108,222 138.8,222 136,240 108,240" fill="#262c58" />
          {/* Nose cone */}
          <polygon points="100,6 64,78 108,78" fill="#ff9a55" />
          <polygon points="100,6 108,78 136,78" fill="#dc5a24" />
          {/* Porthole, lit like the tower windows */}
          <polygon points="117.6,123.3 107.3,133.6 92.7,133.6 82.4,123.3 82.4,108.7 92.7,98.4 107.3,98.4 117.6,108.7" fill="#4a527f" />
          <polygon points="112,121 105,128 95,128 88,121 88,111 95,104 105,104 112,111" fill="#f6dfa0" />
          <polygon points="88,111 95,104 105,104 88,121" fill="#fff6d6" />
          {/* Front fin */}
          <polygon points="108,196 102,268 108,268" fill="#ff8a47" />
          <polygon points="108,196 108,268 114,268" fill="#d2501f" />
        </g>
      </svg>
      <span className="rocket-label">Apply Now</span>
    </a>
  );
}
