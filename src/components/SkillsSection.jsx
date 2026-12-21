import { Code, Layers, Palette, Users } from 'lucide-react';
import { HARD_SKILL_GROUPS, SOFT_SKILLS_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SkillIcon from './SkillIcon';
import TopographicContours from './TopographicContours';

const CARD_ICONS = [Code, Layers, Palette];

export default function SkillsSection() {
  const { ref: sectionRef, revealState } = useScrollReveal();

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="relative overflow-hidden border-t border-[var(--rule)] bg-[var(--paper)] py-16 md:py-24 outline-none"
    >
      <TopographicContours variant="light" />

      <div
        ref={sectionRef}
        data-reveal={revealState}
        className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--teal)]">
            02 // CAPABILITIES
          </p>
          <h2 className="cond wipe-heading mt-3 text-3xl text-[var(--ink)] sm:text-4xl">
            Technical Stack &amp; Core Competencies
          </h2>
        </div>

        {/* Part A: Hard Skills (1 col mobile, 2 cols tablet w/ 3rd spanning 2, 3 cols desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {HARD_SKILL_GROUPS.map((group, idx) => {
            const Icon = CARD_ICONS[idx % CARD_ICONS.length];
            return (
              <article
                key={group.title}
                data-reveal={revealState}
                data-reveal-style="scan"
                style={{ '--d': `${idx * 90}ms` }}
                className={`hud flex flex-col justify-between p-6 ${
                  idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--teal)]">
                      {group.smallLabel}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)]">
                      <Icon className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="cond mt-4 text-lg tracking-tight text-[var(--ink)]">
                    {group.title}
                  </h3>

                  <p className="prose-pretty mt-2.5 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {group.description}
                  </p>
                </div>

                <ul
                  aria-label={`${group.title} badges`}
                  className="mt-6 flex flex-wrap gap-2 border-t border-[var(--rule)] pt-5"
                >
                  {group.badges.map((badge) => (
                    <li
                      key={`${group.smallLabel}-${badge}`}
                      className="skill-chip inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ink)]"
                    >
                      <SkillIcon name={badge} className="h-[18px] w-[18px] shrink-0" />
                      <span>{badge}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Part B: Soft Skills (Full-Width Wide HUD Card) */}
        <article
          data-reveal={revealState}
          data-reveal-style="scan"
          style={{ '--d': '270ms' }}
          className="hud mt-6 p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.42fr_0.58fr] lg:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--teal)]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--teal)]">
                  {SOFT_SKILLS_DATA.smallLabel}
                </span>
              </div>

              <h3 className="cond mt-4 text-lg tracking-tight text-[var(--ink)]">
                {SOFT_SKILLS_DATA.title}
              </h3>

              <p className="prose-pretty mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                {SOFT_SKILLS_DATA.description}
              </p>
            </div>

            <ul
              aria-label="Soft skills"
              className="flex flex-wrap gap-2 lg:justify-end"
            >
              {SOFT_SKILLS_DATA.badges.map((badge) => (
                <li
                  key={badge}
                  className="skill-chip rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--ink)]"
                >
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
