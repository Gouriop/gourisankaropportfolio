import React from 'react';

export const BuildPlateBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0B0D10]"
    >
      {/* Orthogonal faint build-plate grid */}
      <div className="build-plate-grid absolute inset-0 opacity-80" />

      {/* Perspective build-plate floor at bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-[42vh] opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,107,26,0.12) 1px, transparent 1px), linear-gradient(to top, rgba(44,197,255,0.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          transform: 'perspective(540px) rotateX(62deg)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
        }}
      />

      {/* Subtle radial nozzle / sensor ambient glow */}
      <div className="absolute -top-32 right-[12%] h-[420px] w-[420px] rounded-full bg-[#FF6B1A]/[0.06] blur-[120px]" />
      <div className="absolute top-[45%] -left-24 h-[360px] w-[360px] rounded-full bg-[#2CC5FF]/[0.04] blur-[120px]" />
      <div className="absolute bottom-0 right-[25%] h-[320px] w-[320px] rounded-full bg-[#2BD97C]/[0.04] blur-[120px]" />

      {/* Axis markers (X / Y / Z) */}
      <div className="fixed bottom-4 left-4 hidden items-center gap-3 font-mono text-[10px] tracking-widest text-[#5F6A78] lg:flex">
        <span className="flex items-center gap-1">
          <span className="inline-block h-1.5 w-3 bg-[#FF6B1A]" /> +X 256mm
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-1.5 w-3 bg-[#2BD97C]" /> +Y 256mm
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-1.5 w-3 bg-[#2CC5FF]" /> +Z 256mm
        </span>
      </div>
    </div>
  );
};

