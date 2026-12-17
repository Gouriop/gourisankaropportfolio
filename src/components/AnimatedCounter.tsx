import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  label: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  label,
}) => {
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(reducedMotion ? target : 0);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setCount(target);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasRun.current) return;
        hasRun.current = true;
        const duration = 1100;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * target));
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="rounded-lg border border-[#232A35] bg-[#11151B]/80 px-4 py-3 backdrop-blur-sm"
    >
      <div className="flex items-baseline gap-1 font-mono text-2xl font-bold text-[#FF6B1A] sm:text-3xl">
        <span>{String(count).padStart(target >= 10 ? 2 : 1, '0')}</span>
        {suffix && <span className="text-[#2CC5FF]">{suffix}</span>}
      </div>
      <p className="mt-1 text-xs leading-snug text-[#8F9AA8]">{label}</p>
    </div>
  );
};

