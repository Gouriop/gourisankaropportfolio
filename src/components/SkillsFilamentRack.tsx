import React, { useState } from 'react';
import { content, FilamentSpool } from '../data/content';

const SpoolCard: React.FC<{ spool: FilamentSpool }> = ({ spool }) => {
  const [unrolled, setUnrolled] = useState(false);

  return (
    <div
      data-interactive="true"
      role="button"
      tabIndex={0}
      aria-expanded={unrolled}
      onMouseEnter={() => setUnrolled(true)}
      onMouseLeave={() => setUnrolled(false)}
      onClick={() => setUnrolled((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setUnrolled((prev) => !prev);
        }
      }}
      className="group relative flex flex-col rounded-xl border border-[#232A35] bg-[#11151B]/95 p-5 text-left transition-all duration-300 hover:border-[#323C4B] focus-visible:outline-2 focus-visible:outline-[#FF6B1A]"
    >
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#8F9AA8]">
        <span>{spool.materialCode}</span>
        <span style={{ color: spool.colorHex }}>{spool.temp}</span>
      </div>

      {/* Interactive Filament Spool SVG */}
      <div className="my-5 flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0">
          <svg
            viewBox="0 0 80 80"
            className={`h-full w-full transition-transform duration-500 ${
              unrolled ? 'rotate-90' : 'rotate-0'
            }`}
            fill="none"
          >
            {/* Outer flange */}
            <circle cx="40" cy="40" r="36" stroke="#323C4B" strokeWidth="2.5" fill="#0B0D10" />
            {/* Wound filament coils */}
            <circle cx="40" cy="40" r="29" stroke={spool.colorHex} strokeWidth="6" strokeOpacity="0.88" />
            <circle
              cx="40"
              cy="40"
              r="22"
              stroke={spool.colorHex}
              strokeWidth="4"
              strokeOpacity="0.55"
              strokeDasharray="6 3"
            />
            {/* Inner hub */}
            <circle cx="40" cy="40" r="13" stroke="#5F6A78" strokeWidth="2" fill="#161B23" />
            <circle cx="40" cy="40" r="5" fill={spool.colorHex} />
          </svg>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-[#E8EAED]">{spool.category}</h3>
          <p className="mt-1 font-mono text-[11px] text-[#5F6A78]">
            {unrolled ? 'SPOOL_UNROLLED // READY' : 'HOVER OR TAP TO UNROLL'}
          </p>

          {/* Animated unrolling filament strand */}
          <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-[#1B212B]">
            <div
              className="h-full transition-all duration-500"
              style={{
                width: unrolled ? '100%' : '26%',
                backgroundColor: spool.colorHex,
              }}
            />
          </div>
        </div>
      </div>

      {/* Unrolled filament ribbon revealing tools */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          unrolled ? 'max-h-64 opacity-100' : 'max-h-20 opacity-80'
        }`}
      >
        <div
          className="border-l-2 pl-3.5 transition-all"
          style={{ borderColor: spool.colorHex }}
        >
          <ul className="flex flex-wrap gap-1.5">
            {spool.skills.map((skill) => (
              <li
                key={skill}
                className="rounded border border-[#232A35] bg-[#0B0D10] px-2.5 py-1 font-mono text-[11px] text-[#E8EAED]"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export const SkillsFilamentRack: React.FC = () => {
  const { skills } = content;

  return (
    <section id="skills" className="reveal-section relative z-20 mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 lg:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-wider text-[#FF6B1A]">{skills.gcode}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E8EAED] sm:text-4xl">
            Skills Filament Rack
          </h2>
        </div>
        <p className="font-mono text-xs text-[#8F9AA8]">{skills.subtitle}</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {skills.spools.map((spool) => (
          <SpoolCard key={spool.id} spool={spool} />
        ))}
      </div>
    </section>
  );
};

