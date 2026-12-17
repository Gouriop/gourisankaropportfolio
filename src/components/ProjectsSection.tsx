import React, { Suspense, lazy, useState } from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import { ProjectItem, content } from '../data/content';

const LazyProjectPreview3D = lazy(() =>
  import('./ProjectCardPreview3D').then((m) => ({ default: m.ProjectCardPreview3D }))
);

const ProjectSpecCard: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [exploded, setExploded] = useState(false);

  const badgeStyles = {
    orange: 'border-[#FF6B1A]/50 bg-[#FF6B1A]/12 text-[#FF6B1A]',
    green: 'border-[#2BD97C]/50 bg-[#2BD97C]/12 text-[#2BD97C]',
    cyan: 'border-[#2CC5FF]/50 bg-[#2CC5FF]/12 text-[#2CC5FF]',
  }[project.accent];

  return (
    <article
      data-interactive="true"
      onMouseEnter={() => setExploded(true)}
      onMouseLeave={() => setExploded(false)}
      className="group relative flex flex-col justify-between rounded-xl border border-[#232A35] bg-[#11151B]/95 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B1A]/55 hover:shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
    >
      <div>
        {/* Job code & badge header */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#8F9AA8]">{project.jobCode}</span>
          <div className="flex items-center gap-2">
            {project.year && (
              <span className="font-mono text-[11px] text-[#5F6A78]">{project.year}</span>
            )}
            {project.badge && (
              <span className={`rounded border px-2 py-0.5 font-mono text-[10px] ${badgeStyles}`}>
                {project.badge}
              </span>
            )}
          </div>
        </div>

        {/* Optional image/video media slot OR rotating 3D CAD assembly preview */}
        {project.videoUrl ? (
          <video
            src={project.videoUrl}
            controls
            muted
            playsInline
            className="h-40 w-full rounded-lg border border-[#232A35] object-cover"
          />
        ) : project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={`${project.title} hardware prototype`}
            loading="lazy"
            className="h-40 w-full rounded-lg border border-[#232A35] object-cover"
          />
        ) : (
          <Suspense
            fallback={
              <div className="flex h-40 w-full items-center justify-center rounded-lg border border-[#232A35] bg-[#0B0D10] font-mono text-xs text-[#5F6A78]">
                LOADING_CAD_PREVIEW...
              </div>
            }
          >
            <LazyProjectPreview3D
              shape={project.shape}
              accent={project.accent}
              exploded={exploded}
            />
          </Suspense>
        )}

        {/* Exploded view hover readout */}
        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="font-mono text-[11px] text-[#2CC5FF]">{project.context}</span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#5F6A78] transition-colors group-hover:text-[#FF6B1A]">
            <Layers className="h-3 w-3" />
            {exploded ? 'EXPLODED VIEW' : 'HOVER TO EXPLODE'}
          </span>
        </div>

        <h3 className="mt-2 text-lg font-semibold leading-snug text-[#E8EAED] sm:text-xl">
          {project.title}
        </h3>

        {/* Material / Tools / Status Spec Row */}
        <dl className="mt-3 grid grid-cols-1 gap-1.5 rounded-lg border border-[#1E2530] bg-[#0B0D10]/85 p-3 font-mono text-[10.5px] sm:grid-cols-3">
          <div>
            <dt className="text-[#5F6A78]">MATERIAL</dt>
            <dd className="mt-0.5 text-[#E8EAED]">{project.material}</dd>
          </div>
          <div>
            <dt className="text-[#5F6A78]">TOOLS</dt>
            <dd className="mt-0.5 text-[#E8EAED]">{project.tools}</dd>
          </div>
          <div>
            <dt className="text-[#5F6A78]">STATUS</dt>
            <dd className="mt-0.5 text-[#2BD97C]">{project.status}</dd>
          </div>
        </dl>

        {/* Detailed engineering bullet points */}
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#A8B2BF]">
          {project.summary.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FF6B1A]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Stack tags & optional GitHub link slot */}
      <div className="mt-5 border-t border-[#1D2430] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#232A35] bg-[#161B23] px-2 py-0.5 font-mono text-[10px] text-[#C6CDD6]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between font-mono text-[11px]">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#2CC5FF] hover:text-[#FF6B1A]"
            >
              <span>GitHub Source</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="text-[#5F6A78]">// github_url: slot ready in content.ts</span>
          )}
          <span className="text-[#5F6A78]">{project.id}</span>
        </div>
      </div>
    </article>
  );
};

export const ProjectsSection: React.FC = () => {
  const { projects } = content;

  return (
    <section id="projects" className="reveal-section relative z-20 mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 lg:py-20">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-wider text-[#FF6B1A]">{projects.gcode}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E8EAED] sm:text-4xl">
            Featured Projects
          </h2>
        </div>
        <p className="font-mono text-xs text-[#8F9AA8]">{projects.subtitle}</p>
      </div>

      {/* First featured research card spans full width on lg, remaining 4 in 2x2 grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.items.map((project, idx) => (
          <div key={project.id} className={idx === 0 ? 'lg:col-span-2' : ''}>
            <ProjectSpecCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
};

