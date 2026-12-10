import { useEffect, useRef } from 'react';

const lifetime = 240;
const pointerEffects = '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)';

export default function CometTrail() {
  const surface = useRef(null);

  useEffect(() => {
    const media = window.matchMedia(pointerEffects);
    const canvas = surface.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    let frame = 0;
    let points = [];
    let width;
    let height;

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      points = [];
      context.clearRect(0, 0, width, height);
    }

    function resize() {
      clear();
      const density = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
    }

    function draw(now) {
      frame = 0;
      context.clearRect(0, 0, width, height);
      points = points.filter((point) => now - point.time < lifetime);
      context.lineCap = 'round';

      for (let index = 1; index < points.length; index += 1) {
        const point = points[index];
        const previous = points[index - 1];
        const strength = 1 - (now - point.time) / lifetime;
        context.beginPath();
        context.moveTo(previous.x, previous.y);
        context.lineTo(point.x, point.y);
        context.strokeStyle = 'rgba(183, 160, 255, ' + strength * 0.28 + ')';
        context.lineWidth = 1 + strength * 3.5;
        context.stroke();
      }

      if (points.length > 1) frame = requestAnimationFrame(draw);
    }

    function move(event) {
      if (!media.matches || event.pointerType === 'touch') return;

      const time = performance.now();
      if (points.length && time - points.at(-1).time >= lifetime) points = [];
      points.push({ x: event.clientX, y: event.clientY, time });
      if (points.length > 24) points.shift();
      if (!frame) frame = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', clear);
    document.documentElement.addEventListener('pointerleave', clear);
    media.addEventListener('change', clear);

    return () => {
      clear();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', clear);
      document.documentElement.removeEventListener('pointerleave', clear);
      media.removeEventListener('change', clear);
    };
  }, []);

  return <canvas ref={surface} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] h-full w-full motion-reduce:hidden"/>;
}
