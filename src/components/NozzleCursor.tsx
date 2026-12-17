import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const NozzleCursor: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer || reducedMotion) {
      document.body.classList.remove('custom-cursor-active');
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentTrailX = -100;
    let currentTrailY = -100;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPos({ x: targetX, y: targetY });

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"], [data-interactive]')
      );
      setActive(interactive);
    };

    const animateTrail = () => {
      currentTrailX += (targetX - currentTrailX) * 0.18;
      currentTrailY += (targetY - currentTrailY) * 0.18;
      setTrail({ x: currentTrailX, y: currentTrailY });
      rafId = requestAnimationFrame(animateTrail);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animateTrail);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Trailing glow on interactive elements */}
      <div
        className="fixed -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,opacity] duration-200"
        style={{
          left: trail.x,
          top: trail.y,
          width: active ? 40 : 20,
          height: active ? 40 : 20,
          background: active
            ? 'radial-gradient(circle, rgba(255,107,26,0.35) 0%, rgba(44,197,255,0.08) 60%, transparent 100%)'
            : 'radial-gradient(circle, rgba(255,107,26,0.16) 0%, transparent 70%)',
        }}
      />

      {/* Precision nozzle / crosshair tip */}
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        className="fixed -translate-x-1/2 -translate-y-1/2 transition-transform duration-150"
        style={{
          left: pos.x,
          top: pos.y,
          transform: `translate(-50%, -50%) scale(${active ? 1.18 : 1})`,
        }}
      >
        {/* Crosshair ticks */}
        <path
          d="M12 2V6M12 18V22M2 12H6M18 12H22"
          stroke={active ? '#2CC5FF' : '#E8EAED'}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        {/* Hotend nozzle cone outline */}
        <path
          d="M8.5 7.5H15.5V10.5L12 15.5L8.5 10.5V7.5Z"
          stroke="#FF6B1A"
          strokeWidth="1.3"
          fill={active ? 'rgba(255,107,26,0.28)' : 'rgba(11,13,16,0.75)'}
        />
        <circle cx="12" cy="12" r="1.2" fill="#FF6B1A" />
      </svg>
    </div>
  );
};

