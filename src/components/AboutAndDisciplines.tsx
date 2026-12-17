import React from 'react';
import { content } from '../data/content';
import { ComponentBlueprint } from './ComponentIllustrations';

export const AboutAndDisciplines: React.FC = () => {
  const { about, whatIDo } = content;

  const accentMap = {
    orange: 'border-[#FF6B1A]/35 text-[#FF6B1A]',
    green: 'border-[#2BD97C]/35 text-[#2BD97C]',
    cyan: 'border-[#2CC5FF]/35 text-[#2CC5FF]',
  };

  return (
    <>
      {/* ABOUT SECTION */}
      <section id="about" className="reveal-section relative z-20 mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs tracking-wider text-[#FF6B1A]">{about.gcode}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E8EAED] sm:text-4xl">
              About the Workbench
            </h2>
            <p className="mt-2 font-mono text-xs text-[#5F6A78]">{about.comment}</p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#C6CDD6]">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {about.callouts.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-[#232A35] bg-[#11151B]/90 px-3.5 py-3"
                >
                  <div className="font-mono text-[10px] tracking-widest text-[#5F6A78]">
                    {item.label}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#E8EAED]">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating CAD Component Blueprints */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:grid-cols-1">
            <div className="rounded-xl border border-[#232A35] bg-[#11151B]/65 p-4">
              <ComponentBlueprint kind="potentiometer" parallaxFactor={0.03} className="w-full" />
            </div>
            <div className="rounded-xl border border-[#232A35] bg-[#11151B]/65 p-4">
              <ComponentBlueprint kind="stepper" parallaxFactor={-0.02} className="w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT I DO (3 CARDS) */}
      <section id="capabilities" className="reveal-section relative z-20 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#2BD97C]">{whatIDo.gcode}</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#E8EAED] sm:text-3xl">
              What I Do
            </h2>
          </div>
          <p className="font-mono text-xs text-[#8F9AA8]">
            // closed-loop hardware · rapid fabrication · assistive design
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {whatIDo.cards.map((card) => (
            <article
              key={card.id}
              data-interactive="true"
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#232A35] bg-[#11151B]/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#323C4B]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] ${accentMap[card.accent]}`}
                  >
                    {card.gcode}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-[#E8EAED]">{card.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8F9AA8]">{card.description}</p>
              </div>

              <div className="mt-5 border-t border-[#1D2430] pt-4">
                <ComponentBlueprint
                  kind={card.componentIllustration}
                  parallaxFactor={0}
                  className="mx-auto mb-3 w-44 opacity-85 transition-opacity group-hover:opacity-100"
                />
                <div className="flex flex-wrap gap-1.5">
                  {card.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-[#161B23] px-2 py-0.5 font-mono text-[10px] text-[#C6CDD6]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

