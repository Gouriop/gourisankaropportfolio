import React, { Suspense, lazy } from 'react';
import { ArrowDownRight, FileText, Mail } from 'lucide-react';
import { content } from '../data/content';
import { AnimatedCounter } from './AnimatedCounter';
import { ComponentBlueprint } from './ComponentIllustrations';
import { HeroSceneFallback } from './HeroSceneFallback';
import { MagneticButton } from './MagneticButton';

const LazyHeroScene3D = lazy(() =>
  import('./HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
);

export const HeroSection: React.FC = () => {
  const { hero, brand } = content;

  return (
    <section id="hero" className="relative z-20 mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:pt-32 lg:pb-24">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left column: Typography & CTAs */}
        <div className="min-w-0 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#232A35] bg-[#11151B] px-3 py-1.5 font-mono text-[11px] text-[#2BD97C]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#2BD97C]" />
            <span>{hero.gcode}</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#E8EAED] sm:text-5xl lg:text-6xl">
            {hero.name}
          </h1>

          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#E8EAED]/90 sm:text-xl">
            {hero.tagline}
          </p>

          <p className="mt-3 font-mono text-xs tracking-wide text-[#2CC5FF] sm:text-sm">
            {hero.subline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <MagneticButton href="#projects" variant="primary">
              <span>{hero.buttons.primary}</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton href={brand.resumeUrl} variant="secondary">
              <FileText className="h-4 w-4" />
              <span>{hero.buttons.secondary}</span>
            </MagneticButton>

            <MagneticButton href="#contact" variant="ghost">
              <Mail className="h-4 w-4" />
              <span>{hero.buttons.tertiary}</span>
            </MagneticButton>
          </div>
        </div>

        {/* Right column: Interactive 3D Robotic Arm + FDM Gantry */}
        <div className="relative min-w-0 lg:col-span-6">
          <div className="h-[320px] w-full sm:h-[380px] lg:h-[430px]">
            <Suspense fallback={<HeroSceneFallback />}>
              <LazyHeroScene3D />
            </Suspense>
          </div>

          {/* Floating CAD component callout */}
          <ComponentBlueprint
            kind="mpu6050"
            parallaxFactor={0.025}
            className="mt-3 hidden w-48 opacity-85 lg:ml-auto lg:block"
          />
        </div>
      </div>

      {/* Hero Stats: Print-counter style */}
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-14 lg:grid-cols-4">
        {hero.stats.map((stat) => (
          <AnimatedCounter
            key={stat.label}
            target={stat.target}
            suffix={stat.suffix}
            label={stat.label}
          />
        ))}
      </div>
    </section>
  );
};

