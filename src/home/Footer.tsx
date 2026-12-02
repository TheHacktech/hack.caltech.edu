import { siteUrl } from '../components/siteUrl';
import { createElement } from 'react';
import { sponsorPacket } from './content';
import { goToSection } from './sectionNavigation';

const socialLinks = [
  { name: 'Instagram', icon: 'logo-instagram', href: 'https://www.instagram.com/hacktechbycaltech/' },
  { name: 'GitHub', icon: 'logo-github', href: 'https://github.com/TheHacktech/hack.caltech.edu' },
  { name: 'Twitter', icon: 'logo-twitter', href: 'https://x.com/thehacktech?lang=en' },
  { name: 'Twitch', icon: 'logo-twitch', href: 'https://m.twitch.tv/teamhacktech/home' },
];

export function Footer({ openInterest }: { openInterest: () => void }) {
  return (
    <footer className="footer" id="footer">
      <div className="section footer-top">
        <div className="container">
          <div className="footer-brand">
            <button type="button" className="logo-footer" onClick={() => goToSection('home')}>
              <img src={siteUrl('images/logo.svg')} width="75" loading="lazy" alt="Hacktech home" />
            </button>
            <ul className="social-list">
              {socialLinks.map(({ name, href, icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    aria-label={`Hacktech on ${name}`}
                    className="social-link"
                    target="_blank"
                    rel="noopener"
                  >
                    {createElement('ion-icon', { name: icon, 'aria-hidden': true })}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-list">
            <p className="title footer-list-title has-after">Useful Links</p>
            <ul>
              <li>
                <button
                  type="button"
                  className="footer-link"
                  aria-haspopup="dialog"
                  onClick={openInterest}
                >
                  Register Hacker Interest
                </button>
              </li>
              <li>
                <a href="https://static.mlh.io/docs/mlh-code-of-conduct.pdf" className="footer-link">
                  MLH Code of Conduct
                </a>
              </li>
              <li>
                <a href={sponsorPacket} className="footer-link" target="_blank" rel="noopener">
                  2027 Sponsor Packet
                </a>
              </li>
              <li>
                <a href={siteUrl('organizer-interest')} className="footer-link">
                  Organizer Interest Form
                </a>
              </li>
              <li><a href={siteUrl('applicant-privacy/')} className="footer-link">Applicant Privacy Policy</a></li>
              <li><a href={siteUrl('applicant-terms/')} className="footer-link">Applicant Terms of Service</a></li>
            </ul>
          </div>
          <div className="footer-list">
            <p className="title footer-list-title has-after">Contact Us</p>
            <div className="contact-item">
              <span className="span">Location:</span>
              <address className="contact-link">1200 E California Blvd, Pasadena, CA 91125</address>
            </div>
            <div className="contact-item">
              <span className="span">Questions:</span>
              <a href="mailto:hacktech@caltech.edu" className="contact-link">
                hacktech@caltech.edu
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p className="copyright">
            Made with 🤍 by{' '}
            <a href="https://jeffreyszhou.com/" className="name-link" target="_blank" rel="noopener">
              Jeffrey Zhou
            </a>
            . © 2026 Hacktech.
          </p>
        </div>
      </div>
    </footer>
  );
}
