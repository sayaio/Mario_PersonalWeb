import { useState } from 'react';
import { Clock, ExternalLink, Figma, Play } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ModalDialog from './ModalDialog';

function ProjectThumbnail({ project, isFeatured = false }) {
  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-xl border border-black/10 bg-[#E8E6E0] ${
        isFeatured ? 'lg:self-center' : ''
      }`}
    >
      <img
        src={project.thumbnail}
        alt={project.thumbnailAlt || `${project.title} project thumbnail`}
        width={2688}
        height={1512}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />

      {/* Subtle corner badge preserving editorial hierarchy */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full border border-black/10 bg-[#F4F3EF]/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink)] backdrop-blur-sm">
          {project.codeTag}
        </span>
        {project.year && (
          <span className="rounded-full bg-[var(--ink)]/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--yellow)] backdrop-blur-sm">
            {project.year}
          </span>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const { ref: sectionRef, revealState } = useScrollReveal();
  const [activeEmbedProject, setActiveEmbedProject] = useState(null);

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="border-t border-[var(--rule)] bg-[var(--paper-alt)]/55 py-16 md:py-24 outline-none"
    >
      <div
        ref={sectionRef}
        data-reveal={revealState}
        className="mx-auto max-w-6xl px-5 sm:px-8"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--teal)]">
            03 // SELECTED WORKS
          </p>
          <h2 className="cond wipe-heading mt-3 text-3xl text-[var(--ink)] sm:text-4xl">
            Featured Projects &amp; Prototypes
          </h2>
        </div>

        {/* 1 featured full-width card (NACHOAN-AR) + balanced 2x2 grid of 4 projects = zero empty holes */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {PROJECTS_DATA.map((project, idx) => {
            const isFeatured = Boolean(project.featured);
            return (
              <article
                key={project.id}
                data-reveal={revealState}
                data-reveal-style="scan"
                style={{ '--d': `${idx * 80}ms` }}
                className={`project-card group hud overflow-hidden transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(11,16,38,0.14)] ${
                  isFeatured
                    ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-[1.22fr_0.78fr] gap-0 lg:gap-2 p-3 sm:p-4'
                    : 'flex flex-col p-3 sm:p-4'
                }`}
              >
                <ProjectThumbnail project={project} isFeatured={isFeatured} />

                <div
                  className={`flex flex-1 flex-col justify-between ${
                    isFeatured ? 'pt-5 px-2 pb-2 lg:p-6' : 'pt-5 px-2 pb-2 sm:p-4 sm:pt-5'
                  }`}
                >
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--teal)]">
                      {project.category}
                    </p>

                    <h3
                      className={`mt-1.5 font-bold tracking-tight text-[var(--ink)] ${
                        isFeatured ? 'text-2xl sm:text-[1.75rem]' : 'text-xl'
                      }`}
                    >
                      {project.title}
                      <span className="mt-1 block text-sm font-medium text-[var(--ink-soft)]">
                        {project.subtitle}
                      </span>
                    </h3>

                    <p className="prose-pretty mt-3.5 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
                      {project.description}
                    </p>

                    <ul
                      aria-label={`${project.title} technology stack`}
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-[var(--rule)] bg-[var(--paper)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons (wrap neatly & stay tap-friendly) */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--rule)] pt-5">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cut-btn cut-btn-primary min-h-[40px]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.figmaEmbedUrl && (
                      <button
                        type="button"
                        onClick={() => setActiveEmbedProject(project)}
                        className="cut-btn cut-btn-primary min-h-[40px] cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Interactive Preview</span>
                      </button>
                    )}

                    {project.figmaUrl && (
                      <a
                        href={project.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cut-btn cut-btn-outline min-h-[40px]"
                      >
                        <Figma className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Figma</span>
                      </a>
                    )}

                    {project.statusBadge && (
                      <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-dashed border-[var(--rule)] bg-[var(--paper)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--ink-soft)]">
                        <Clock className="h-3 w-3 text-[var(--teal)]" aria-hidden="true" />
                        <span>{project.statusBadge}</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Responsive Interactive Figma Embed Modal */}
      <ModalDialog
        open={Boolean(activeEmbedProject)}
        onClose={() => setActiveEmbedProject(null)}
        title={
          activeEmbedProject
            ? `${activeEmbedProject.title} — ${activeEmbedProject.subtitle}`
            : 'Figma Prototype Preview'
        }
        subtitle={activeEmbedProject?.category}
        headerActions={
          activeEmbedProject?.figmaUrl && (
            <a
              href={activeEmbedProject.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--paper-alt)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
            >
              <span>Open in Figma</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )
        }
      >
        {activeEmbedProject && (
          <div className="space-y-3">
            <div className="relative mx-auto aspect-[16/10] w-full max-w-[min(100%,calc((90dvh-9.5rem)*1.6))] overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--paper-alt)]">
              <iframe
                title={`${activeEmbedProject.title} interactive Figma prototype`}
                src={activeEmbedProject.figmaEmbedUrl}
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
            {activeEmbedProject.figmaUrl && (
              <div className="flex sm:hidden justify-end">
                <a
                  href={activeEmbedProject.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--paper-card)] px-4 py-2 text-xs font-medium text-[var(--ink)]"
                >
                  <span>Open in Figma</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
