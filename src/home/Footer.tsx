import { siteUrl } from '../components/siteUrl';
import { createElement } from 'react';
import { applicationPortalUrl, sponsorPacket } from './content';
import { goToSection } from './sectionNavigation';
import { trackApplyClick } from './productionAnalytics';
import { ParkedRocket } from './HeroRocket';

const socialLinks = [
  { name: 'Instagram', icon: 'logo-instagram', href: 'https://www.instagram.com/hacktechbycaltech/' },
  { name: 'GitHub', icon: 'logo-github', href: 'https://github.com/TheHacktech/hack.caltech.edu' },
  { name: 'Twitter', icon: 'logo-twitter', href: 'https://x.com/thehacktech?lang=en' },
  { name: 'Twitch', icon: 'logo-twitch', href: 'https://m.twitch.tv/teamhacktech/home' },
];

export function Footer() {
  return (
    <footer className="footer pixel-footer" id="footer">
      <div className="container">
        <div className="pixel-footer-columns">
          <div>
            <button type="button" className="pixel-footer-logo" onClick={() => goToSection('home')}>
              <img src={siteUrl('images/logo.svg')} width="44" alt="Hacktech home" />
              <span aria-hidden="true">Hacktech</span>
            </button>
            <ul className="pixel-footer-socials">
              {socialLinks.map(({ name, href, icon }) => (
                <li key={name}>
                  <a href={href} aria-label={`Hacktech on ${name}`} target="_blank" rel="noopener">
                    {createElement('ion-icon', { name: icon, 'aria-hidden': true })}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav className="pixel-footer-column" aria-labelledby="footer-links-title">
            <h2 className="pixel-footer-title" id="footer-links-title">Links</h2>
            <ul>
              <li>
                <a href={applicationPortalUrl} onClick={() => trackApplyClick('footer')}>Apply to Hacktech 2027</a>
              </li>
              <li><a href="https://static.mlh.io/docs/mlh-code-of-conduct.pdf">MLH Code of Conduct</a></li>
              <li><a href={sponsorPacket} target="_blank" rel="noopener">2027 Sponsor Packet</a></li>
              <li><a href={siteUrl('organizer-interest')}>Organizer Interest Form</a></li>
            </ul>
          </nav>
          <div className="pixel-footer-column">
            <h2 className="pixel-footer-title">Contact</h2>
            <address>1200 E California Blvd, Pasadena, CA 91125</address>
            <a href="mailto:hacktech@caltech.edu">hacktech@caltech.edu</a>
          </div>
        </div>
      </div>
      <div className="pixel-footer-ground">
        <ParkedRocket className="pixel-footer-rocket" />
        <p className="pixel-footer-credit">
          Made with 🤍 by{' '}
          <a href="https://jeffreyszhou.com/" target="_blank" rel="noopener">Jeffrey Zhou</a>
          . © 2026 Hacktech.
        </p>
      </div>
    </footer>
  );
}
