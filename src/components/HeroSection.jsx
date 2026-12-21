import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { HERO_TELEMETRY, PROFILE_DATA } from '../data/portfolioData';
import HeroTopographicContours from './HeroTopographicContours';
import HeroPortraitReveal from './HeroPortraitReveal';

export default function HeroSection() {
  const heroRef = useRef(null);
  const [isAuraActive, setIsAuraActive] = useState(false);

  return (
    <section
      id="top"
      ref={heroRef}
      tabIndex={-1}
      className="hero-top hero-sans relative min-h-[100svh] lg:min-h-[max(100svh,680px)] w-full overflow-hidden bg-[#F2F1EC] text-[#111111] outline-none"
    >
      {/* Layer 0: Subtle flowing organic topographic contours */}
      <HeroTopographicContours />

      {/* Layer 1: Full-width bottom-centered 60fps interactive Canvas dual-portrait reveal */}
      <HeroPortraitReveal interactionRef={heroRef} isFullReveal={isAuraActive} />

      {/* Visually-hidden portrait description for assistive technologies */}
      <p className="visually-hidden">
        Interactive dual-layer portrait of Muhammad Mario Auliarahman revealing a stylized metallic
        portrait with a Python snake and blue Golang mascot on pointer movement or when Show Aura is
        toggled.
      </p>

      {/* Layer 2: Minimalist Editorial Layout framing the centerpiece portrait */}
      <div className="pointer-events-none relative z-20 mx-auto flex min-h-[100svh] lg:min-h-[max(100svh,680px)] w-full max-w-[1400px] flex-col justify-start px-5 pt-22 pb-[465px] sm:px-8 sm:pt-24 sm:pb-[520px] lg:grid lg:grid-cols-[minmax(0,320px)_1fr_minmax(0,260px)] lg:items-end lg:gap-8 lg:px-10 lg:pt-28 lg:pb-12 xl:grid-cols-[minmax(0,360px)_1fr_minmax(0,280px)]">
        {/* Left Editorial Column */}
        <div className="hero-enter pointer-events-auto flex flex-col items-start lg:self-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(17,17,17,0.09)] bg-[rgba(244,243,239,0.75)] px-3 py-1 backdrop-blur-sm">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#FFD400] shadow-[0_0_8px_rgba(255,190,0,0.78)]"
              aria-hidden="true"
            />
            <span className="hero-micro-label text-[#5C5C57]">
              Bandung, ID • Available
            </span>
          </div>

          <h1 className="hero-display mt-4 text-[clamp(2.8rem,9vw,3.9rem)] lg:text-[clamp(2.85rem,4.05vw,4.35rem)] text-[#111111]">
            <span className="block">Muhammad</span>
            <span className="block">Mario</span>
            <span className="block">Auliarahman</span>
          </h1>

          <p className="mt-3.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#5C5C57]">
            Informatics Undergraduate • Software Developer • UI/UX &amp; QA
          </p>

          <p className="prose-pretty mt-3.5 max-w-[33ch] text-[14px] leading-relaxed text-[#5C5C57]">
            {PROFILE_DATA.intro}
          </p>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE_DATA.cvUrl}
              download={PROFILE_DATA.cvFileName}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#111111] px-5 py-2 text-xs font-medium text-[#F2F1EC] transition-all duration-200 hover:bg-[#2A2A27] hover:-translate-y-0.5"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={() => setIsAuraActive((prev) => !prev)}
              aria-pressed={isAuraActive}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 cursor-pointer ${
                isAuraActive
                  ? 'border-[#FFD400] bg-[#111111] text-[#FFD400] shadow-[0_6px_22px_rgba(255,190,0,0.32)]'
                  : 'border-[rgba(17,17,17,0.12)] bg-[rgba(244,243,239,0.78)] text-[#111111] backdrop-blur-sm hover:border-[#FFD400] hover:bg-[rgba(255,212,0,0.12)]'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full transition-colors ${
                  isAuraActive ? 'bg-[#FFD400] aura-dot-active' : 'bg-[#8C8C85]'
                }`}
                aria-hidden="true"
              />
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isAuraActive ? 'Show Default' : 'Show Aura'}</span>
            </button>
          </div>

            {/* Socials */}
            <div className="relative z-30 mt-5 flex flex-wrap items-center gap-4 border-t border-[rgba(17,17,17,0.09)] pt-4 w-full max-w-[300px]">
            <a
              href={PROFILE_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5C57] transition-colors hover:text-[#111111]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5C57] transition-colors hover:text-[#111111]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5C57] transition-colors hover:text-[#111111]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Center Spacer — Portrait sits flush bottom-center in z-10 */}
        <div className="hidden lg:block" aria-hidden="true" />

        {/* Right Editorial Telemetry Column (Desktop/Tablet cleanly framed alongside portrait) */}
        <div className="hero-enter hero-enter-delay-1 pointer-events-auto mt-6 hidden lg:flex flex-col gap-5 lg:mt-0 lg:self-center">
          <div className="border-t border-[rgba(17,17,17,0.09)] pt-3.5">
            <p className="hero-micro-label">{HERO_TELEMETRY.currently.label}</p>
            <p className="mt-1.5 text-sm font-semibold text-[#111111]">
              {HERO_TELEMETRY.currently.title}
            </p>
            <p className="mt-0.5 text-xs text-[#5C5C57]">
              {HERO_TELEMETRY.currently.subtitle}
            </p>
          </div>

          <a
            href="#projects"
            className="group block border-t border-[rgba(17,17,17,0.09)] pt-3.5 transition-opacity hover:opacity-80"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="hero-micro-label">{HERO_TELEMETRY.latestProject.label}</p>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#5C5C57] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]"
                aria-hidden="true"
              />
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[#111111]">
              {HERO_TELEMETRY.latestProject.title}
            </p>
            <p className="mt-0.5 text-xs text-[#5C5C57]">
              {HERO_TELEMETRY.latestProject.subtitle}
            </p>
          </a>

          <div className="border-t border-[rgba(17,17,17,0.09)] pt-3.5">
            <p className="hero-micro-label">{HERO_TELEMETRY.atAGlance.label}</p>
            <dl className="mt-2.5 grid grid-cols-3 gap-3">
              {HERO_TELEMETRY.atAGlance.stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="hero-display text-3xl text-[#111111]">{stat.value}</dd>
                  <dt className="hero-micro-label mt-1 text-[10px]">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex items-center justify-between border-t border-[rgba(17,17,17,0.09)] pt-4">
            <span className="hero-micro-label text-[#8C8C85]">
              {isAuraActive ? 'Aura Active' : 'Hover to Reveal'}
            </span>
            <a
              href="#projects"
              className="inline-flex items-center gap-1 rounded-full border border-[rgba(17,17,17,0.12)] bg-[rgba(244,243,239,0.75)] px-3.5 py-1.5 text-[11px] font-medium text-[#111111] backdrop-blur-sm transition-colors hover:bg-[#111111] hover:text-[#F2F1EC]"
            >
              <span>View Works</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Subtle bottom hairline marking transition to below-the-fold sections */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-[rgba(17,17,17,0.09)]"
        aria-hidden="true"
      />
    </section>
  );
}
