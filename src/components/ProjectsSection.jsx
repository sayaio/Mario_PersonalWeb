import { useState } from 'react';
import {
  Accessibility,
  Activity,
  Clock,
  ExternalLink,
  Figma,
  Globe,
  HeartPulse,
  Layers,
  LayoutGrid,
  MapPin,
  Navigation,
  Play,
  ShoppingBag,
  Smartphone,
  Users,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ModalDialog from './ModalDialog';

function ProjectEditorialHeader({ project }) {
  const paletteByTheme = {
    teal: 'from-[#E2ECEC] via-[#EDF1EE] to-[#D6E5E7]',
    amber: 'from-[#F1EBD9] via-[#F2EFE5] to-[#EAE1C6]',
    navy: 'from-[#E3E7EE] via-[#EDEFF1] to-[#D7DFEA]',
    stone: 'from-[#EAE8DF] via-[#F0EFE8] to-[#DFDDD1]',
  };

  const renderDomainGraphic = () => {
    switch (project.id) {
      case 'diffatech':
        return (
          <div className="chamfer-media-inner flex items-center gap-3" aria-hidden="true">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--rule)] bg-[var(--paper-card)] shadow-sm">
              <Accessibility className="h-5 w-5 text-[var(--teal)]" />
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 rounded-full border border-[var(--rule)] bg-[var(--paper-card)] px-3 py-1 font-mono text-[10px] font-semibold text-[var(--ink)]">
                <Globe className="h-3 w-3 text-[var(--teal)]" />
                <span>WCAG 2.1 ACCESSIBLE</span>
              </div>
              <div className="flex gap-1.5">
                <span className="h-1.5 w-16 rounded-full bg-[var(--teal)]/45" />
                <span className="h-1.5 w-8 rounded-full bg-[var(--ink)]/20" />
              </div>
            </div>
          </div>
        );

      case 'humana-app':
        return (
          <div className="chamfer-media-inner flex items-center gap-3" aria-hidden="true">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--rule)] bg-[var(--paper-card)] shadow-sm">
              <Smartphone className="h-5 w-5 text-[var(--teal)]" />
            </div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--rule)] bg-[var(--paper-card)]">
                <Users className="h-4 w-4 text-[var(--ink)]" />
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--rule)] bg-[var(--paper-card)]">
                <Layers className="h-4 w-4 text-[var(--teal)]" />
              </div>
            </div>
          </div>
        );

      case 'mediviz-app':
        return (
          <div className="chamfer-media-inner flex items-center gap-3" aria-hidden="true">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--rule)] bg-[var(--paper-card)] shadow-sm">
              <HeartPulse className="h-5 w-5 text-[var(--teal)]" />
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-[var(--rule)] bg-[var(--paper-card)] px-3 py-2">
              <Activity className="h-4 w-4 text-[var(--teal)]" />
              <div className="flex items-end gap-1 h-4">
                <span className="w-1 h-2 rounded-full bg-[var(--ink)]/30" />
                <span className="w-1 h-4 rounded-full bg-[var(--teal)]" />
                <span className="w-1 h-2.5 rounded-full bg-[var(--ink)]/45" />
                <span className="w-1 h-3.5 rounded-full bg-[var(--teal)]/75" />
              </div>
              <LayoutGrid className="h-4 w-4 text-[var(--ink-soft)] ml-1" />
            </div>
          </div>
        );

      default:
        return (
          <div className="chamfer-media-inner flex items-center gap-3" aria-hidden="true">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--rule)] bg-[var(--paper-card)] shadow-sm">
              <MapPin className="h-5 w-5 text-[var(--teal)]" />
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[var(--rule)] bg-[var(--paper-card)] px-3 py-1.5 font-mono text-[10px] font-semibold text-[var(--ink)]">
              <Navigation className="h-3 w-3 text-[var(--teal)]" />
              <span>LIVE ROUTE CONCEPT</span>
              <ShoppingBag className="h-3 w-3 text-[var(--ink-soft)]" />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="p-3 pb-0">
      <div
        className={`chamfer-media burn border border-[var(--rule)] bg-gradient-to-br ${
          paletteByTheme[project.theme] || paletteByTheme.teal
        } px-5 py-5`}
      >
        {/* Subtle geometric grid overlay */}
        <div className="profile-card-grid pointer-events-none absolute inset-0 opacity-85" aria-hidden="true" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-[var(--rule)] bg-[var(--paper-card)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink)]">
            {project.codeTag}
          </span>
          <span className="rounded-full bg-[var(--ink)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--yellow)]">
            {project.category}
          </span>
        </div>

        <div className="relative z-10 mt-5 flex items-end justify-between">
          {renderDomainGraphic()}
        </div>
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
      className="border-t border-[var(--rule)] bg-[var(--paper-alt)]/55 py-20 sm:py-28 outline-none"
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

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROJECTS_DATA.map((project, idx) => (
            <article
              key={project.id}
              data-reveal={revealState}
              data-reveal-style="scan"
              style={{ '--d': `${idx * 90}ms` }}
              className="project-card hud flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(11,16,38,0.14)]"
            >
              <ProjectEditorialHeader project={project} />

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[var(--ink)]">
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

                {/* Chamfered Actions & Status Footer */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--rule)] pt-5">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cut-btn cut-btn-primary"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.figmaEmbedUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveEmbedProject(project)}
                      className="cut-btn cut-btn-primary cursor-pointer"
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
                      className="cut-btn cut-btn-outline"
                    >
                      <Figma className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Figma Design</span>
                    </a>
                  )}

                  {project.statusBadge && (
                    <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-dashed border-[var(--rule)] bg-[var(--paper)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--ink-soft)]">
                      <Clock className="h-3 w-3 text-[var(--teal)]" aria-hidden="true" />
                      <span>{project.statusBadge}</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Figma Embed Modal */}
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
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--paper-alt)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
            >
              <span>Open in Figma</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )
        }
      >
        {activeEmbedProject && (
          <div className="space-y-3">
            <div className="overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--paper-alt)]">
              <iframe
                title={`${activeEmbedProject.title} interactive Figma prototype`}
                style={{ border: '1px solid rgba(0, 0, 0, 0.1)' }}
                width="100%"
                height="500"
                src={activeEmbedProject.figmaEmbedUrl}
                allowFullScreen
                className="block w-full min-h-[420px] sm:min-h-[500px]"
              />
            </div>
            {activeEmbedProject.figmaUrl && (
              <div className="flex sm:hidden justify-end">
                <a
                  href={activeEmbedProject.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--paper-card)] px-4 py-2 text-xs font-medium text-[var(--ink)]"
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
