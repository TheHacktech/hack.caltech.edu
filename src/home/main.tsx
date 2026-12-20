import { useEffect, useState } from 'react';
import { mount } from '../components/mount';
import { About } from './About';
import { Faq } from './Faq';
import { Footer } from './Footer';
import { Header } from './Header';
import { Hero } from './Hero';
import { StarField } from '../components/StarField';
import { InquiryDialog } from './InquiryDialog';
import { Sponsors } from './Sponsors';
import { goToSection, openLegacySection } from './sectionNavigation';
import { enableProductionAnalytics } from './productionAnalytics';
import '../styles/style.css';
import '../styles/gallery.css';
import '../styles/touchups.css';
import '../styles/home.css';
import '../styles/home-dialog.css';
import '../styles/night.css';

function HomePage() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  useEffect(openLegacySection, []);

  return (
    <>
      <button type="button" className="skip-link" onClick={() => goToSection('main-content')}>
        Skip to content
      </button>
      <StarField />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero openInquiry={() => setInquiryOpen(true)} />
        <div className="home-content">
          <About />
          <Sponsors />
          <Faq />
        </div>
      </main>
      <Footer />
      <InquiryDialog open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
    </>
  );
}

mount(<HomePage />);
enableProductionAnalytics();
