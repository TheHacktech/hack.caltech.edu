import { siteUrl } from '../components/siteUrl';
import { useRef } from 'react';
import { eventDate, eventStart } from './schedule';
import { useHeroParallax } from './useHeroParallax';
import { HeroRocket } from './HeroRocket';
import { HeroSaturn } from './HeroSaturn';

interface HeroProps {
  openInquiry: () => void;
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
