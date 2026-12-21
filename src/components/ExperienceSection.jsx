import { useEffect, useState } from 'react';
import { Briefcase, ChevronLeft, ChevronRight, Expand, Users } from 'lucide-react';
import { ORGANIZATION_EXPERIENCE, WORK_EXPERIENCE } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ModalDialog from './ModalDialog';
import TopographicContours from './TopographicContours';

function ExperienceEntryCard({ entry, onOpenPhoto, revealState, index }) {
  const hasImages = Array.isArray(entry.images) && entry.images.length > 0;
  const isSingleImage = hasImages && entry.images.length === 1;
  const isOngoing = entry.period.toLowerCase().includes('present');

  return (
    <div
      data-reveal={revealState}
      style={{ '--d': `${index * 85}ms` }}
      className="relative pl-6 sm:pl-8"
    >
      {/* Chronological Timeline Node */}
      <span
        aria-hidden="true"
        className={`absolute -left-[5px] top-7 h-2.5 w-2.5 rounded-full border-2 border-[var(--paper)] ${
          isOngoing ? 'bg-[var(--teal)] ring-4 ring-[rgb(10_122_140_/_0.18)]' : 'bg-[var(--ink-soft)]'
        }`}
      />

      <article className="hud p-6 sm:p-7">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h4 className="text-lg font-bold tracking-tight text-[var(--ink)]">
              {entry.role}
            </h4>
            <p className="mt-0.5 text-sm font-medium text-[var(--ink-soft)]">
              {entry.organization}
            </p>
          </div>

          <span
            className={`self-start shrink-0 rounded-full px-3.5 py-1 font-mono text-xs font-semibold ${
              isOngoing
                ? 'bg-[var(--ink)] text-[var(--yellow)]'
                : 'border border-[var(--rule)] bg-[var(--paper-alt)] text-[var(--ink)]'
            }`}
          >
            {entry.period}
          </span>
        </div>

        <p className="prose-pretty mt-4 max-w-[74ch] text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[15px]">
          {entry.description}
        </p>

        {/* Render gallery ONLY when image files exist; zero placeholders for text-only entries */}
        {hasImages && (
          <div
            className={`mt-5 ${
              isSingleImage
                ? entry.images[0].height > entry.images[0].width
                  ? 'max-w-[260px] sm:max-w-[300px]'
                  : 'max-w-md'
                : 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {entry.images.map((img, idx) => {
              const isPortraitSingle = isSingleImage && img.height > img.width;
              return (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => onOpenPhoto(entry, idx)}
                  aria-label={`Inspect photo ${idx + 1} of ${entry.images.length} for ${entry.role}`}
                  className="group relative block w-full overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--frame-bg)] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--teal)]"
                >
                  <div
                    className={`w-full overflow-hidden ${
                      isSingleImage
                        ? isPortraitSingle
                          ? 'aspect-[3/4]'
                          : 'aspect-[16/10]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: img.objectPosition || '50% 50%' }}
                      className="h-full w-full rounded-xl object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--paper)]/30 bg-[var(--ink)]/80 text-[var(--paper)] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </article>
    </div>
  );
}

export default function ExperienceSection() {
  const { ref: sectionRef, revealState } = useScrollReveal();
  const [lightboxState, setLightboxState] = useState(null);

  const openPhoto = (entry, index) => {
    setLightboxState({ entry, index });
  };

  const closeLightbox = () => {
    setLightboxState(null);
  };

  const totalImages = lightboxState?.entry?.images?.length ?? 0;
  const activeImage =
    lightboxState && totalImages > 0
      ? lightboxState.entry.images[lightboxState.index]
      : null;

  const goPrev = () => {
    if (!lightboxState || totalImages <= 1) return;
    setLightboxState((prev) => ({
      ...prev,
      index: (prev.index - 1 + totalImages) % totalImages,
    }));
  };

  const goNext = () => {
    if (!lightboxState || totalImages <= 1) return;
    setLightboxState((prev) => ({
      ...prev,
      index: (prev.index + 1) % totalImages,
    }));
  };

  useEffect(() => {
    if (!lightboxState || totalImages <= 1) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section
      id="experience"
      tabIndex={-1}
      className="relative overflow-hidden border-t border-[var(--rule)] bg-[var(--paper)] py-20 sm:py-28 outline-none"
    >
      <TopographicContours variant="light" />

      <div
        ref={sectionRef}
        data-reveal={revealState}
        className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--teal)]">
              04 // TRACK RECORD
            </p>
            <h2 className="cond wipe-heading mt-3 text-3xl text-[var(--ink)] sm:text-4xl">
              Experience &amp; Organizational Leadership
            </h2>
          </div>

          <span className="self-start rounded-full border border-[var(--rule)] bg-[var(--paper-card)] px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-soft)]">
            Newest to Oldest
          </span>
        </div>

        <div className="mt-12 space-y-14">
          {/* Subsection 5A: Work & Official Experience */}
          <div>
            <div className="mb-6 flex items-center gap-2.5 border-b border-[var(--rule)] pb-3">
              <Briefcase className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink)]">
                Work &amp; Official Experience
              </h3>
            </div>

            <div className="ml-2 space-y-5 border-l border-[var(--rule)]">
              {WORK_EXPERIENCE.map((entry, idx) => (
                <ExperienceEntryCard
                  key={entry.id}
                  entry={entry}
                  onOpenPhoto={openPhoto}
                  revealState={revealState}
                  index={idx}
                />
              ))}
            </div>
          </div>

          {/* Subsection 5B: Organization & Committee Experience */}
          <div>
            <div className="mb-6 flex items-center gap-2.5 border-b border-[var(--rule)] pb-3">
              <Users className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink)]">
                Organization &amp; Committee Experience
              </h3>
            </div>

            <div className="ml-2 space-y-5 border-l border-[var(--rule)]">
              {ORGANIZATION_EXPERIENCE.map((entry, idx) => (
                <ExperienceEntryCard
                  key={entry.id}
                  entry={entry}
                  onOpenPhoto={openPhoto}
                  revealState={revealState}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full-View Photo Lightbox Modal */}
      <ModalDialog
        open={Boolean(activeImage)}
        onClose={closeLightbox}
        title={lightboxState?.entry?.role || 'Experience Documentation'}
        subtitle={
          lightboxState?.entry
            ? `${lightboxState.entry.organization} • ${lightboxState.entry.period}`
            : ''
        }
        maxWidthClass="max-w-4xl"
      >
        {activeImage && (
          <div className="space-y-4">
            <div className="relative flex items-center justify-center overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--frame-bg)] p-2 sm:p-3">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[68dvh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[var(--ink-soft)]">{activeImage.caption}</p>

              {totalImages > 1 && (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-14 text-center font-mono text-xs font-medium text-[var(--ink-soft)]">
                    {lightboxState.index + 1} / {totalImages}
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
