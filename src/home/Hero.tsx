import { siteUrl } from '../components/siteUrl';
import { StarField } from '../components/StarField';
import { createElement, useRef } from 'react';
import { applicationPortalUrl } from './content';
import { trackApplyClick } from './productionAnalytics';
import { eventDateShort, eventStart } from './schedule';
import { useCursorParallax } from './useCursorParallax';
import { useHeroParallax } from './useHeroParallax';
import { HeroRocket } from './HeroRocket';

interface HeroProps {
  openInquiry: () => void;
}

/**
 * Whether a point of the hero falls on open sky in the wallpaper, which is
 * 2000 x 1125, scaled to cover the hero and anchored to its bottom centre.
 */
function isWallpaperSky(x: number, y: number, width: number, height: number) {
  const scale = Math.max(width / 2000, height / 1125);
  const imageX = (x - (width - 2000 * scale) / 2) / scale;
  const imageY = (y - (height - 1125 * scale)) / scale;
  const onTower = imageX > 790 && imageX < 1225 && imageY > 130;
  return imageY < 540 && !onTower;
}

export function Hero({ openInquiry }: HeroProps) {
  const hero = useRef<HTMLElement>(null);
  useHeroParallax(hero);
  useCursorParallax(hero);

  return (
    <div className="hero-launch">
    <section ref={hero} className="hero" id="home" aria-label="Hacktech">
      <img
        src={siteUrl('images/hero-wallpaper.webp')}
        alt=""
        className="hero-wallpaper"
        fetchPriority="high"
      />
      <StarField className="hero-stars" isSky={isWallpaperSky} />
      <div className="container">
        <h1 className="hero-title-wrapper hero-title-text" aria-label="Hacktech by Caltech">
          Hacktech
        </h1>
        <p className="section-subtitle hero-date">
          <time dateTime={eventStart}>{eventDateShort}</time>
        </p>
        <div className="hero-passes">
          <a
            href={applicationPortalUrl}
            className="hero-pass hero-pass--apply"
            onClick={() => trackApplyClick('hero')}
          >
            <span className="hero-pass-stub" aria-hidden="true">
              {createElement('ion-icon', { name: 'rocket', 'aria-hidden': true })}
            </span>
            <span className="hero-pass-label">Apply Now</span>
          </a>
          <button
            type="button"
            className="hero-pass"
            aria-haspopup="dialog"
            aria-controls="application-modal"
            onClick={openInquiry}
          >
            <span className="hero-pass-stub" aria-hidden="true">
              {createElement('ion-icon', { name: 'planet', 'aria-hidden': true })}
            </span>
            <span className="hero-pass-label">Sponsor / Judge</span>
          </button>
        </div>
      </div>
      {/* Leaves the lower part of the wallpaper in view. */}
      <div className="hero-scene" aria-hidden="true" />
      <HeroRocket />
      <div className="hero-divider" aria-hidden="true" />
    </section>
    </div>
  );
}
