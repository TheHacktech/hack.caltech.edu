import { useEffect, useRef } from 'react';
import { reducedMotionQuery, useMediaQuery } from './useMediaQuery';

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  /** Seconds per twinkle. */
  twinkle: number;
  /** Where in its cycle the star starts, so the sky doesn't pulse in unison. */
  phase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  angle: number;
  speed: number;
  distance: number;
}

const STAR_DENSITY = 0.00015;
const HEAD = '255, 255, 255';
const TRAIL = '255, 196, 139';

interface StarFieldProps {
  /** Extra class for placement; the default fills the window behind the page. */
  className?: string;
  /** Limits where stars may appear, for backdrops that are only partly sky. */
  isSky?: (x: number, y: number, width: number, height: number) => boolean;
}

/** A night sky on a canvas: twinkling stars with frequent shooting stars. */
export function StarField({ className, isSky }: StarFieldProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useMediaQuery(reducedMotionQuery);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let shooting: ShootingStar[] = [];
    let last = 0;
    let nextLaunch = 0;

    function launch(): ShootingStar {
      // Each edge sends its stars diagonally inward.
      const edge = Math.floor(Math.random() * 4);
      const along = Math.random();
      const [x, y, degrees] = [
        [along * width, 0, 45],
        [width, along * height, 135],
        [along * width, height, 225],
        [0, along * height, 315],
      ][edge];
      return { x, y, angle: (degrees * Math.PI) / 180, speed: 600 + Math.random() * 1200, distance: 0 };
    }

    function drawStars(time: number) {
      for (const star of stars) {
        // Mostly dim with a brief bright flash, so the twinkle reads at a glance.
        const wave = 0.5 + 0.5 * Math.sin((time / 1000 / star.twinkle) * Math.PI * 2 + star.phase);
        const opacity = reducedMotion ? star.opacity : 0.12 + 0.88 * wave * wave * wave;
        context!.fillStyle = `rgba(${HEAD}, ${opacity})`;
        context!.beginPath();
        context!.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context!.fill();
      }
    }

    function drawShooting(star: ShootingStar) {
      // The trail lengthens the farther the star has travelled.
      const length = 10 * (1 + star.distance / 100);
      const tailX = star.x - Math.cos(star.angle) * length;
      const tailY = star.y - Math.sin(star.angle) * length;
      const gradient = context!.createLinearGradient(tailX, tailY, star.x, star.y);
      gradient.addColorStop(0, `rgba(${TRAIL}, 0)`);
      gradient.addColorStop(1, `rgba(${HEAD}, 1)`);
      context!.strokeStyle = gradient;
      context!.lineWidth = 1.5;
      context!.lineCap = 'round';
      context!.beginPath();
      context!.moveTo(tailX, tailY);
      context!.lineTo(star.x, star.y);
      context!.stroke();
    }

    function draw(time: number) {
      const elapsed = Math.min((time - last) / 1000, 0.05);
      last = time;
      context!.clearRect(0, 0, width, height);
      drawStars(time);
      if (time >= nextLaunch) {
        shooting.push(launch());
        nextLaunch = time + 350 + Math.random() * 1100;
      }
      shooting = shooting.filter((star) => {
        const step = star.speed * elapsed;
        star.x += Math.cos(star.angle) * step;
        star.y += Math.sin(star.angle) * step;
        star.distance += step;
        drawShooting(star);
        // Keep it until the whole trail has left the window.
        const margin = 10 * (1 + star.distance / 100);
        return star.x > -margin && star.x < width + margin && star.y > -margin && star.y < height + margin;
      });
      frame = requestAnimationFrame(draw);
    }

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = element!.clientWidth;
      height = element!.clientHeight;
      element!.width = width * ratio;
      element!.height = height * ratio;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = Array.from({ length: Math.floor(width * height * STAR_DENSITY) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.1 + 0.5,
        opacity: Math.random() * 0.5 + 0.5,
        twinkle: 1.2 + Math.random() * 2.6,
        phase: Math.random() * Math.PI * 2,
      })).filter((star) => !isSky || isSky(star.x, star.y, width, height));
      shooting = [];
      // Without motion the sky is drawn once per size and left alone.
      if (reducedMotion) {
        context!.clearRect(0, 0, width, height);
        drawStars(0);
      }
    }

    let onScreen = true;
    function updateAnimation() {
      cancelAnimationFrame(frame);
      if (reducedMotion || document.hidden || !onScreen) return;
      last = performance.now();
      nextLaunch = last + 800;
      frame = requestAnimationFrame(draw);
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    // A sky that has scrolled out of view stops drawing.
    const intersection = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      updateAnimation();
    });
    intersection.observe(element);
    updateAnimation();
    document.addEventListener('visibilitychange', updateAnimation);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', updateAnimation);
    };
  }, [reducedMotion, isSky]);

  return <canvas ref={canvas} className={className ?? 'star-field'} aria-hidden="true" />;
}
