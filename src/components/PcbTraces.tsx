import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const PcbEdgeTraces: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const onScroll = () => {
      setScrollOffset(window.scrollY * 0.25);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 inset-x-0 z-10 hidden xl:block">
      {/* Left rail copper-green PCB trace */}
      <svg
        className="absolute top-20 left-3 h-[85vh] w-8 opacity-65"
        viewBox="0 0 32 800"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M16 0 V140 L26 155 V320 L10 340 V520 L24 540 V710 L16 725 V800"
          stroke="#2BD97C"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        {!reducedMotion && (
          <path
            d="M16 0 V140 L26 155 V320 L10 340 V520 L24 540 V710 L16 725 V800"
            stroke="#2BD97C"
            strokeWidth="2"
            strokeDasharray="18 92"
            strokeDashoffset={-scrollOffset}
          />
        )}
        {[140, 320, 520, 710].map((y, idx) => (
          <g key={y}>
            <circle cx={idx % 2 === 0 ? 16 : 26} cy={y} r="4" fill="#0B0D10" stroke="#2BD97C" strokeWidth="1.5" />
            <circle cx={idx % 2 === 0 ? 16 : 26} cy={y} r="1.5" fill="#FF6B1A" />
          </g>
        ))}
      </svg>

      {/* Right rail cyan/green trace */}
      <svg
        className="absolute top-24 right-3 h-[85vh] w-8 opacity-65"
        viewBox="0 0 32 800"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M16 0 V180 L6 198 V380 L22 400 V600 L8 620 V800"
          stroke="#2BD97C"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        {!reducedMotion && (
          <path
            d="M16 0 V180 L6 198 V380 L22 400 V600 L8 620 V800"
            stroke="#2CC5FF"
            strokeWidth="2"
            strokeDasharray="14 86"
            strokeDashoffset={scrollOffset}
          />
        )}
        {[180, 380, 600].map((y, idx) => (
          <g key={y}>
            <circle cx={idx === 1 ? 6 : 16} cy={y} r="4" fill="#0B0D10" stroke="#2BD97C" strokeWidth="1.5" />
            <circle cx={idx === 1 ? 6 : 16} cy={y} r="1.5" fill="#2CC5FF" />
          </g>
        ))}
      </svg>
    </div>
  );
};

interface PcbSectionDividerProps {
  label?: string;
}

export const PcbSectionDivider: React.FC<PcbSectionDividerProps> = ({ label }) => {
  const reducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="relative mx-auto my-2 max-w-6xl px-4 sm:px-6">
      <svg className="h-7 w-full" viewBox="0 0 1200 28" fill="none" preserveAspectRatio="none">
        {/* Base trace */}
        <path
          d="M0 14 H280 L294 6 H540 L554 22 H840 L854 14 H1200"
          stroke="#2BD97C"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
        {/* Signal pulse */}
        <path
          d="M0 14 H280 L294 6 H540 L554 22 H840 L854 14 H1200"
          stroke="#2BD97C"
          strokeWidth="2"
          className={reducedMotion ? '' : 'pcb-pulse'}
        />
        {/* Solder pads at junctions */}
        {[
          { x: 280, y: 14 },
          { x: 294, y: 6 },
          { x: 540, y: 6 },
          { x: 554, y: 22 },
          { x: 840, y: 22 },
          { x: 854, y: 14 },
        ].map((pad, idx) => (
          <g key={idx}>
            <circle cx={pad.x} cy={pad.y} r="4.5" fill="#0B0D10" stroke="#2BD97C" strokeWidth="1.5" />
            <circle cx={pad.x} cy={pad.y} r="1.6" fill="#FF6B1A" />
          </g>
        ))}
      </svg>
      {label && (
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0B0D10] px-3 font-mono text-[10px] tracking-widest text-[#2BD97C]/80">
          {label}
        </span>
      )}
    </div>
  );
};

