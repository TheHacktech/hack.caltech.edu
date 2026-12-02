import { useEffect, useState } from 'react';
import { goToSection } from './sectionNavigation';

export function BackToTop() {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const update = () => setShowBackTop(window.scrollY > 100);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <button
      type="button"
      onClick={() => goToSection('home')}
      className={showBackTop ? 'back-top-btn active' : 'back-top-btn'}
      aria-label="Back to top"
      tabIndex={showBackTop ? 0 : -1}
    >
      <svg
        width="23"
        height="23"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20V4m-7 7 7-7 7 7" />
      </svg>
    </button>
  );
}
