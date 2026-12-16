import { useEffect, useState } from 'react';
import { applicationPortalUrl } from './content';
import { deadlineLabel, applicationDeadline } from './schedule';
import { trackApplyClick } from './productionAnalytics';

export function ApplicationBanner() {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'hidden'>('visible');

  useEffect(() => {
    if (phase !== 'visible') return;
    const timer = window.setTimeout(() => setPhase('leaving'), 10_000);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === 'hidden') return null;
  return (
    <aside className="apply-banner" aria-labelledby="apply-banner-title"
      data-phase={phase} inert={phase === 'leaving'}
      onAnimationEnd={() => { if (phase === 'leaving') setPhase('hidden'); }}>
      <p>
        <strong id="apply-banner-title">Applications are now open!</strong>{' '}
        Click <a href={applicationPortalUrl} onClick={() => trackApplyClick('banner')}>I’m a Hacker!</a> to get started.{' '}
        Apply by <time dateTime={applicationDeadline}>{deadlineLabel}</time>.
      </p>
      <button type="button" aria-label="Dismiss application announcement" onClick={() => setPhase('leaving')}>×</button>
    </aside>
  );
}
