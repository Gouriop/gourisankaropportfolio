import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './hooks/useReducedMotion';
import { BuildPlateBackground } from './components/BuildPlateBackground';
import { PrintProgressBar } from './components/PrintProgressBar';
import { PcbEdgeTraces, PcbSectionDivider } from './components/PcbTraces';
import { NozzleCursor } from './components/NozzleCursor';
import { HeroSection } from './components/HeroSection';
import { AboutAndDisciplines } from './components/AboutAndDisciplines';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceAndLeadership } from './components/ExperienceAndLeadership';
import { SkillsFilamentRack } from './components/SkillsFilamentRack';
import { RecognitionAndContact } from './components/RecognitionAndContact';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-hidden bg-[#0B0D10] text-[#E8EAED]">
      <BuildPlateBackground />
      <PcbEdgeTraces />
      <NozzleCursor />
      <PrintProgressBar />

      <main className="relative z-20">
        <HeroSection />
        <PcbSectionDivider label="BUS_01 // M104" />
        <AboutAndDisciplines />
        <PcbSectionDivider label="BUS_02 // G1 X10 Y20" />
        <ProjectsSection />
        <PcbSectionDivider label="BUS_03 // M117" />
        <ExperienceAndLeadership />
        <PcbSectionDivider label="BUS_04 // T0-T3" />
        <SkillsFilamentRack />
        <PcbSectionDivider label="BUS_05 // M503" />
        <RecognitionAndContact />
      </main>
    </div>
  );
};

export default App;

