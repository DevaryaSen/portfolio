import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export interface ParallaxOffset {
  /** Normalized cursor coordinate from -1 to 1 */
  x: number;
  y: number;
}

/**
 * Smoothly interpolated mouse-driven parallax coordinates (-1..1).
 * Automatically stays at (0, 0) for touch devices and reduced-motion preferences.
 */
export function useMouseParallax(): ParallaxOffset {
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState<ParallaxOffset>({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) {
      setOffset({ x: 0, y: 0 });
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let active = true;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetX = ((event.clientX / w) - 0.5) * 2;
      targetY = ((event.clientY / h) - 0.5) * 2;
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      if (!active) return;
      currentX += (targetX - currentX) * 0.065;
      currentY += (targetY - currentY) * 0.065;
      if (Math.abs(currentX - targetX) > 0.001 || Math.abs(currentY - targetY) > 0.001) {
        setOffset({ x: currentX, y: currentY });
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [reducedMotion]);

  return offset;
}
