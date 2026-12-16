import { siteUrl } from '../components/siteUrl';
import { useRef } from 'react';
import { applicationPortalUrl, showHackerNotification } from './content';
import { eventDate, eventStart } from './schedule';
import { useHeroParallax } from './useHeroParallax';
import { HeroFlares } from './HeroFlares';
import { trackApplyClick } from './productionAnalytics';

interface HeroProps {
  openInquiry: () => void;
}

export function Hero({ openInquiry }: HeroProps) {
  const hero = useRef<HTMLElement>(null);
  useHeroParallax(hero);

  return (
    <section ref={hero} className="hero" id="home" aria-label="Hacktech">
      <div className="container">
        <h1 className="hero-title-wrapper">
          <img src={siteUrl('images/logo-text.svg')} alt="Hacktech by Caltech" className="hero-title-image" />
        </h1>
        <p className="section-subtitle hero-date">
          <time dateTime={eventStart}>{eventDate}</time>
        </p>
        <div className="hero-actions">
          <div className="btn-wrapper">
            <a href={applicationPortalUrl} className="btn action-button" onClick={() => trackApplyClick('hero')}>
              I'm a Hacker!
            </a>
            {showHackerNotification && (
              <span className="notification-bubble" aria-hidden="true">1</span>
            )}
          </div>
          <button
            type="button"
            className="btn action-button"
            aria-haspopup="dialog"
            aria-controls="application-modal"
            onClick={openInquiry}
          >
            I'm a Sponsor/Judge!
          </button>
        </div>
      </div>
      <div className="hero-scene">
        <HeroFlares />
        <div className="hero-layer hero-layer--people">
          <img
            src={siteUrl('images/hero-people.webp')}
            width="900"
            height="439"
            alt="Hacktech participants gathered on campus"
            className="hero-people"
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="hero-divider" aria-hidden="true" />
    </section>
  );
}
