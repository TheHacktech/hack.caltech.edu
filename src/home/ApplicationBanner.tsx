import { useEffect, useState } from 'react';
import { applicationPortalUrl } from './content';
import { trackApplyClick } from './productionAnalytics';

export function ApplicationBanner() {
  const [visible, setVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!visible || hovered || focused) return;
    const timer = window.setTimeout(() => setVisible(false), 10_000);
    return () => window.clearTimeout(timer);
  }, [visible, hovered, focused]);

  if (!visible) return null;
  return (
    <aside className="apply-banner" aria-labelledby="apply-banner-title"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)} onBlur={event => setFocused(event.currentTarget.contains(event.relatedTarget))}>
      <div>
        <strong id="apply-banner-title">Applications are now open!</strong>
        <p>Click <a href={applicationPortalUrl} onClick={() => trackApplyClick('banner')}>I’m a Hacker!</a> to get started.</p>
        <p>Apply by <time dateTime="2027-01-09T23:59:00-08:00">January 9, 2027 at 11:59 p.m. Pacific</time>. No late applications.</p>
      </div>
      <button type="button" aria-label="Dismiss application announcement" onClick={() => setVisible(false)}>×</button>
    </aside>
  );
}
