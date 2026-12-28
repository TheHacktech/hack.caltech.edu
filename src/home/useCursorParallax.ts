import { useEffect, type RefObject } from 'react';
import { reducedMotionQuery, useMediaQuery } from '../components/useMediaQuery';

/**
 * Follows the mouse with two custom properties on the hero, --cursor-x and
 * --cursor-y (each -1 to 1, eased), which its layers turn into small offsets
 * of different sizes to give the scene some depth.
 */
export function useCursorParallax(hero: RefObject<HTMLElement | null>) {
  const reducedMotion = useMediaQuery(reducedMotionQuery);

  useEffect(() => {
    const element = hero.current;
    if (!element || reducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;

    const step = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      const settled = Math.abs(targetX - x) < 0.001 && Math.abs(targetY - y) < 0.001;
      if (settled) {
        x = targetX;
        y = targetY;
      }
      element.style.setProperty('--cursor-x', x.toFixed(4));
      element.style.setProperty('--cursor-y', y.toFixed(4));
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const aim = (nextX: number, nextY: number) => {
      targetX = nextX;
      targetY = nextY;
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      aim((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
    };
    const recentre = () => aim(0, 0);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', recentre);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', recentre);
      cancelAnimationFrame(frame);
      element.style.removeProperty('--cursor-x');
      element.style.removeProperty('--cursor-y');
    };
  }, [hero, reducedMotion]);
}
