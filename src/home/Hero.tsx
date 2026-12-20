import { siteUrl } from '../components/siteUrl';
import { StarField } from '../components/StarField';
import { useRef } from 'react';
import { eventDate, eventStart } from './schedule';
import { useHeroParallax } from './useHeroParallax';
import { HeroRocket } from './HeroRocket';
import { HeroSaturn } from './HeroSaturn';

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
        <h1 className="hero-title-wrapper">
          <img src={siteUrl('images/logo-text.svg')} alt="Hacktech by Caltech" className="hero-title-image" />
        </h1>
        <p className="section-subtitle hero-date">
          <time dateTime={eventStart}>{eventDate}</time>
        </p>
      </div>
      {/* Leaves the lower part of the wallpaper in view. */}
      <div className="hero-scene" aria-hidden="true" />
      <HeroRocket />
      <HeroSaturn openInquiry={openInquiry} />
      <div className="hero-divider" aria-hidden="true" />
    </section>
    </div>
  );
}
