import React from 'react';

export const HeroSceneFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-[#232A35] bg-[#0F1318] p-6">
    <svg viewBox="0 0 520 380" className="h-full w-full max-w-[520px]" fill="none">
      <path d="M50 290 L260 350 L470 290 L260 230 Z" stroke="#232A35" strokeWidth="1.5" fill="#131820" />
      <path d="M100 290 L260 335 L420 290" stroke="#FF6B1A" strokeOpacity="0.25" />
      <path d="M145 270 V85 H385 V270" stroke="#5F6A78" strokeWidth="6" strokeLinecap="round" />
      <path d="M145 140 H385" stroke="#8F9AA8" strokeWidth="4" />
      <rect x="242" y="126" width="38" height="28" rx="3" fill="#161B23" stroke="#FF6B1A" strokeWidth="1.5" />
      <path d="M254 154 H268 L261 170 Z" fill="#FF6B1A" />
      <circle cx="261" cy="172" r="8" fill="#FF6B1A" fillOpacity="0.25" />
      <rect x="175" y="255" width="172" height="22" rx="2" fill="#FF6B1A" fillOpacity="0.14" stroke="#FF6B1A" strokeOpacity="0.6" />
      <text x="261" y="270" textAnchor="middle" fill="#FF6B1A" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        GOURISANKAR OP
      </text>
      <rect x="78" y="255" width="46" height="18" rx="3" fill="#1A2029" stroke="#2CC5FF" strokeWidth="1.4" />
      <path d="M101 255 L118 190" stroke="#8F9AA8" strokeWidth="8" strokeLinecap="round" />
      <circle cx="118" cy="190" r="7" fill="#FF6B1A" />
      <path d="M118 190 Q158 148 205 162" stroke="#2CC5FF" strokeWidth="5" strokeDasharray="6 3" strokeLinecap="round" />
      <circle cx="205" cy="162" r="5" fill="#2BD97C" />
      <text x="18" y="28" fill="#2BD97C" fontSize="9" fontFamily="JetBrains Mono, monospace">
        SIM // 3-DOF FLEXIBLE LINK + FDM GANTRY
      </text>
    </svg>
  </div>
);

