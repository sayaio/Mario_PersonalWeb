import { Code2, Figma, GraduationCap, ShieldCheck } from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import TopographicContours from './TopographicContours';

const HIGHLIGHT_ICONS = [GraduationCap, Figma, Code2, ShieldCheck];

export default function AboutSection() {
  const { ref: sectionRef, revealState } = useScrollReveal();

  return (
    <section
      id="about"
      tabIndex={-1}
      className="section-dark relative overflow-hidden bg-[var(--ink)] py-16 md:py-24 text-[var(--paper)] outline-none"
    >
      <TopographicContours variant="dark" />

      <div
        ref={sectionRef}
        data-reveal={revealState}
        className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:gap-14">
          {/* Left Label & Condensed Display Heading */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--yellow)]">
              {ABOUT_DATA.label}
            </p>
            <h2 className="cond wipe-heading mt-4 text-3xl text-[var(--paper)] sm:text-4xl lg:text-[2.65rem]">
              {ABOUT_DATA.heading}
            </h2>
          </div>

          {/* Right Bio HUD Card & Focus Pills */}
          <div className="space-y-4">
            <div
              data-reveal={revealState}
              data-reveal-style="scan"
              style={{ '--d': '80ms' }}
              className="hud hud-dark p-6 sm:p-8"
            >
              <p className="prose-pretty max-w-3xl text-[clamp(0.95rem,1.2vw,1.125rem)] leading-[1.78] text-[var(--ink-muted-dark)]">
                {ABOUT_DATA.body}
              </p>
            </div>

            <ul
              aria-label="Academic and core focus highlights"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {ABOUT_DATA.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <li
                    key={item}
                    data-reveal={revealState}
                    style={{ '--d': `${(idx + 1) * 75}ms` }}
                    className="hud hud-dark flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-[var(--paper)]"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[var(--yellow)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
