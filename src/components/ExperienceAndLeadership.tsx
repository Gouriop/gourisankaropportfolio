import React from 'react';
import { content } from '../data/content';
import { ComponentBlueprint } from './ComponentIllustrations';

export const ExperienceAndLeadership: React.FC = () => {
  const { experience, leadership } = content;

  return (
    <>
      {/* EXPERIENCE: Vertical Print Timeline (newest on top) */}
      <section id="experience" className="reveal-section relative z-20 mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-wider text-[#2CC5FF]">{experience.gcode}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E8EAED] sm:text-4xl">
              Experience
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#8F9AA8]">
              // vertical print timeline — newest layer on top
            </p>

            <div className="mt-8 hidden space-y-4 lg:block">
              <div className="rounded-xl border border-[#232A35] bg-[#11151B]/65 p-4">
                <ComponentBlueprint kind="servo" parallaxFactor={0.025} className="w-full" />
              </div>
              <div className="rounded-xl border border-[#232A35] bg-[#11151B]/65 p-4">
                <ComponentBlueprint kind="solenoid" parallaxFactor={-0.02} className="w-full" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative space-y-6 border-l border-[#2BD97C]/40 pl-6 sm:pl-8">
              {experience.items.map((item, idx) => (
                <article
                  key={`${item.role}-${idx}`}
                  className="relative rounded-xl border border-[#232A35] bg-[#11151B]/90 p-5 transition-colors hover:border-[#323C4B]"
                >
                  {/* Solder-pad timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 bg-[#0B0D10] sm:-left-[39px] ${
                      idx === 0 ? 'border-[#FF6B1A]' : 'border-[#2BD97C]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        idx === 0 ? 'bg-[#FF6B1A]' : 'bg-[#2BD97C]'
                      }`}
                    />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#FF6B1A]">{item.period}</span>
                    <span className="rounded border border-[#232A35] bg-[#0B0D10] px-2 py-0.5 font-mono text-[10px] text-[#8F9AA8]">
                      {item.layerRange}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold text-[#E8EAED]">{item.role}</h3>
                  <p className="font-mono text-xs text-[#2CC5FF]">{item.organization}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A8B2BF]">{item.details}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP & COMMUNITY */}
      <section id="leadership" className="reveal-section relative z-20 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-7">
          <p className="font-mono text-xs tracking-wider text-[#2BD97C]">{leadership.gcode}</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#E8EAED] sm:text-3xl">
            Leadership &amp; Community
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {leadership.items.map((node) => (
            <article
              key={node.code}
              className="rounded-xl border border-[#232A35] bg-[#11151B]/85 p-5 transition-colors hover:border-[#2BD97C]/50"
            >
              <span className="font-mono text-[10px] tracking-widest text-[#2BD97C]">
                {node.code}
              </span>
              <h3 className="mt-2 text-base font-semibold text-[#E8EAED]">{node.role}</h3>
              <p className="mt-1 font-mono text-xs text-[#2CC5FF]">{node.organization}</p>
              {node.details && (
                <p className="mt-3 text-sm leading-relaxed text-[#A8B2BF]">{node.details}</p>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

