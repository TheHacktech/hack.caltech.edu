import { useEffect, useState } from 'react';
import { applicationPortalUrl } from './content';
import { trackApplyClick } from './productionAnalytics';

export function ApplicationBanner() {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'hidden'>(() =>
    window.scrollY > 0 ? 'hidden' : 'visible'
  );

  useEffect(() => {
    if (phase !== 'visible') return;
    const dismiss = () => setPhase('leaving');
    let lastY = Math.max(0, window.scrollY);
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (y > lastY) dismiss();
      lastY = y;
    };
    const timer = window.setTimeout(dismiss, 10_000);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [phase]);

  if (phase === 'hidden') return null;
  return (
    <aside className="apply-banner" aria-labelledby="apply-banner-title"
      data-phase={phase} inert={phase === 'leaving'}
      onAnimationEnd={() => { if (phase === 'leaving') setPhase('hidden'); }}>
      <p>
        <strong id="apply-banner-title">Applications are now open!</strong>{' '}
        Click <a href={applicationPortalUrl} onClick={() => trackApplyClick('banner')}>I’m a Hacker!</a> to get started.{' '}
        Apply by <time dateTime="2027-01-09T23:59:00-08:00">January 9, 2027 at 11:59 p.m. PT</time>.
      </p>
      <button type="button" aria-label="Dismiss application announcement" onClick={() => setPhase('leaving')}>×</button>
    </aside>
  );
}
