import React, { useEffect, useState } from 'react';
import { content } from '../data/content';

const TOTAL_SECONDS = 19 * 60 + 14; // 00:19:14 total simulated print time

function formatEta(remainingSeconds: number): string {
  const hrs = Math.floor(remainingSeconds / 3600);
  const mins = Math.floor((remainingSeconds % 3600) / 60);
  const secs = Math.floor(remainingSeconds % 60);
  return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
}

export const PrintProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress(ratio);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const totalLayers = content.brand.totalPrintLayers;
  const currentLayer = Math.max(1, Math.round(progress * totalLayers));
  const pct = Math.round(progress * 100);
  const remainingSec = Math.max(0, Math.round((1 - progress) * TOTAL_SECONDS));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#232A35] bg-[#0B0D10]/90 backdrop-blur-md">
      {/* Top 2px extruder progress rail */}
      <div className="h-[2px] w-full bg-[#161B23]">
        <div
          className="h-full bg-gradient-to-r from-[#FF6B1A] via-[#2CC5FF] to-[#2BD97C] transition-[width] duration-75"
          style={{ width: `${Math.max(2, pct)}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-mono text-xs font-semibold tracking-wider text-[#E8EAED] hover:text-[#FF6B1A]"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-[#FF6B1A] shadow-[0_0_8px_#FF6B1A]" />
          <span>{content.brand.name}</span>
        </a>

        {/* Live printer status readout */}
        <div
          aria-label="Scroll print progress"
          className="hidden items-center gap-2 rounded border border-[#232A35] bg-[#11151B] px-3 py-1 font-mono text-[11px] text-[#8F9AA8] md:flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#2BD97C]" />
          <span className="text-[#E8EAED]">
            LAYER {String(currentLayer).padStart(3, '0')}/{totalLayers}
          </span>
          <span className="text-[#5F6A78]">·</span>
          <span className="text-[#FF6B1A]">{pct}%</span>
          <span className="text-[#5F6A78]">·</span>
          <span>ETA {formatEta(remainingSec)}</span>
        </div>

        <nav aria-label="Primary navigation" className="flex items-center gap-3 sm:gap-5">
          <a
            href="#about"
            className="font-mono text-[11px] uppercase tracking-wider text-[#8F9AA8] transition-colors hover:text-[#E8EAED]"
          >
            About
          </a>
          <a
            href="#projects"
            className="font-mono text-[11px] uppercase tracking-wider text-[#8F9AA8] transition-colors hover:text-[#FF6B1A]"
          >
            Projects
          </a>
          <a
            href="#experience"
            className="hidden font-mono text-[11px] uppercase tracking-wider text-[#8F9AA8] transition-colors hover:text-[#E8EAED] sm:inline"
          >
            Timeline
          </a>
          <a
            href="#skills"
            className="hidden font-mono text-[11px] uppercase tracking-wider text-[#8F9AA8] transition-colors hover:text-[#2CC5FF] sm:inline"
          >
            Rack
          </a>
          <a
            href="#contact"
            className="rounded border border-[#FF6B1A]/60 bg-[#FF6B1A]/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FF6B1A] transition-colors hover:bg-[#FF6B1A] hover:text-[#0B0D10]"
          >
            Contact
          </a>
        </nav>
      </div>

      {/* Compact mobile printer readout */}
      <div className="flex items-center justify-between border-t border-[#161B23] bg-[#0E1116] px-4 py-1 font-mono text-[10px] text-[#8F9AA8] md:hidden">
        <span>
          LAYER {String(currentLayer).padStart(3, '0')}/{totalLayers}
        </span>
        <span className="text-[#FF6B1A]">{pct}%</span>
        <span>ETA {formatEta(remainingSec)}</span>
      </div>
    </header>
  );
};

