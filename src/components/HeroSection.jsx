import { useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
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
      className="hero-top hero-sans relative min-h-[100svh] lg:min-h-[max(100svh,680px)] w-full touch-pan-y cursor-crosshair overflow-hidden bg-[#F2F1EC] text-[#111111] outline-none"
    >
      {/* Layer 0: Subtle flowing organic topographic contours */}
      <HeroTopographicContours />

      {/* Layer 1: Full-width bottom-centered 60fps interactive Canvas dual-portrait reveal */}
      <HeroPortraitReveal interactionRef={heroRef} isFullReveal={isAuraActive} />

      {/* Visually-hidden portrait description for assistive technologies */}
      <p className="visually-hidden">
        Interactive dual-layer portrait of Muhammad Mario Auliarahman revealing a stylized metallic
        portrait with a Python snake and blue Golang mascot on crosshair slide or when Show Aura is
        toggled.
      </p>

      {/* Layer 2: Multi-device Editorial Frame */}
      <div className="pointer-events-none relative z-20 mx-auto flex min-h-[100svh] lg:min-h-[max(100svh,680px)] w-full max-w-[1440px] flex-col justify-between px-4 pt-20 pb-5 sm:px-6 sm:pt-22 sm:pb-6 lg:grid lg:grid-cols-[minmax(0,280px)_1fr_minmax(0,264px)] xl:grid-cols-[minmax(0,350px)_1fr_minmax(0,276px)] lg:grid-rows-[1fr_auto] lg:gap-x-6 lg:gap-y-4 lg:px-10 lg:pt-24 lg:pb-8">
        {/* === TOP/LEFT IDENTITY BLOCK === */}
        <div className="hero-enter pointer-events-auto flex flex-col items-center text-center lg:col-start-1 lg:row-start-1 lg:items-start lg:self-center lg:text-left">
          <div className="inline-flex cursor-default items-center gap-2 rounded-full border border-[rgba(17,17,17,0.09)] bg-[rgba(242,241,236,0.82)] px-3 py-1 backdrop-blur-sm">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#FFD400] shadow-[0_0_8px_rgba(255,190,0,0.78)]"
              aria-hidden="true"
            />
            <span className="hero-micro-label text-[#5C5C57]">
              Bandung, ID • Available
            </span>
          </div>

          <h1 className="hero-display mt-3 text-[clamp(2.3rem,10.2vw,3.35rem)] md:text-[clamp(3rem,6vw,4.1rem)] lg:text-[clamp(2.55rem,3.6vw,4.2rem)] text-[#111111]">
            <span className="block lg:block">
              <span className="lg:hidden">Mario</span>
              <span className="hidden lg:inline">Muhammad Mario</span>
            </span>
            <span className="block">Auliarahman</span>
          </h1>

          {/* 3 Icon Metadata Rows */}
          <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.11em] text-[#5C5C57] lg:mt-4 lg:flex-col lg:items-start lg:gap-1.5 lg:text-left">
            <li className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#111111]/70" aria-hidden="true" />
              <span>Bandung, Indonesia</span>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#111111]/70" aria-hidden="true" />
              <span>Informatics, Telkom Univ.</span>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Code2 className="h-3.5 w-3.5 shrink-0 text-[#111111]/70" aria-hidden="true" />
              <span>Software Dev • UI/UX &amp; QA</span>
            </li>
          </ul>

          {/* Compact Inline Telemetry Strip (Mobile & iPad Portrait <1024px) */}
          <p className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full border border-[rgba(17,17,17,0.08)] bg-[rgba(242,241,236,0.78)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#111111] backdrop-blur-sm lg:hidden">
            <span>{HERO_TELEMETRY.atAGlance.stats[0].value} PROJECTS</span>
            <span aria-hidden="true" className="text-[#8C8C85]">·</span>
            <span>{HERO_TELEMETRY.atAGlance.stats[1].value} EXPERIENCES</span>
            <span aria-hidden="true" className="text-[#8C8C85]">·</span>
            <span>{HERO_TELEMETRY.atAGlance.stats[2].value} ORGS</span>
          </p>

          {/* Desktop Intro, CV Download & Socials */}
          <p className="prose-pretty mt-3.5 hidden max-w-[33ch] text-[14px] leading-relaxed text-[#5C5C57] lg:block">
            {PROFILE_DATA.intro}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-3 lg:mt-5 lg:justify-start">
            <a
              href={PROFILE_DATA.cvUrl}
              download={PROFILE_DATA.cvFileName}
              className="inline-flex min-h-[38px] lg:min-h-10 items-center gap-1.5 lg:gap-2 rounded-full bg-[#111111] px-4 lg:px-5 py-1.5 lg:py-2 text-[11px] lg:text-xs font-medium text-[#F2F1EC] transition-all duration-200 hover:bg-[#2A2A27] hover:-translate-y-0.5 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <div className="flex items-center gap-3.5 text-xs font-medium text-[#5C5C57] lg:hidden">
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border border-[rgba(17,17,17,0.1)] bg-[rgba(242,241,236,0.82)] text-[#111111] cursor-pointer"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border border-[rgba(17,17,17,0.1)] bg-[rgba(242,241,236,0.82)] text-[#111111] cursor-pointer"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                aria-label="Send email"
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border border-[rgba(17,17,17,0.1)] bg-[rgba(242,241,236,0.82)] text-[#111111] cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Desktop Social Row */}
          <div className="mt-5 hidden flex-wrap items-center gap-4 border-t border-[rgba(17,17,17,0.09)] pt-4 w-full max-w-[300px] lg:flex">
            <a
              href={PROFILE_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5C57] transition-colors hover:text-[#111111] cursor-pointer"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5C57] transition-colors hover:text-[#111111] cursor-pointer"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5C57] transition-colors hover:text-[#111111] cursor-pointer"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Center Spacer (Portrait fills bottom-center in z-10) */}
        <div
          className="min-h-[300px] sm:min-h-[360px] md:min-h-[420px] lg:col-start-2 lg:row-span-2 lg:min-h-0"
          aria-hidden="true"
        />

        {/* === RIGHT TELEMETRY COLUMN (Desktop >=1024px) === */}
        <div className="hero-enter hero-enter-delay-1 pointer-events-auto hidden lg:col-start-3 lg:row-start-1 lg:flex lg:flex-col lg:gap-5 lg:self-center">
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
            className="group block cursor-pointer border-t border-[rgba(17,17,17,0.09)] pt-3.5 transition-opacity hover:opacity-80"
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
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#5C5C57]">
              {HERO_TELEMETRY.latestProject.subtitle}
            </p>
          </a>

          <div className="border-t border-[rgba(17,17,17,0.09)] pt-3.5">
            <p className="hero-micro-label">{HERO_TELEMETRY.atAGlance.label}</p>
            <dl className="mt-2.5 flex items-start justify-between gap-3">
              {HERO_TELEMETRY.atAGlance.stats.map((stat) => (
                <div key={stat.label} className="shrink-0">
                  <dd className="hero-display text-3xl text-[#111111]">{stat.value}</dd>
                  <dt className="hero-micro-label mt-1 text-[9px] tracking-[0.09em] xl:text-[10px]">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* === BOTTOM CONTROLS ROW (Non-overlapping down to 360px!) === */}
        <div className="pointer-events-none flex w-full items-end justify-between gap-2 lg:col-span-3 lg:row-start-2">
          {/* Bottom-Left: SHOW AURA / SHOW DEFAULT toggle */}
          <button
            type="button"
            onClick={() => setIsAuraActive((prev) => !prev)}
            aria-pressed={isAuraActive}
            className={`pointer-events-auto inline-flex min-h-[38px] lg:min-h-11 items-center gap-2 rounded-full border px-3 py-2 text-[10px] sm:px-4 sm:py-2 sm:text-[11px] font-semibold uppercase tracking-[0.11em] transition-all duration-200 cursor-pointer backdrop-blur-md whitespace-nowrap ${
              isAuraActive
                ? 'border-[#FFD400] bg-[#111111] text-[#FFD400] shadow-[0_6px_24px_rgba(255,190,0,0.34)]'
                : 'border-[rgba(17,17,17,0.14)] bg-[rgba(242,241,236,0.88)] text-[#111111] hover:border-[#FFD400] hover:bg-[rgba(255,212,0,0.14)]'
            }`}
          >
            <span
              className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                isAuraActive ? 'bg-[#FFD400] aura-dot-active' : 'bg-[#8C8C85]'
              }`}
              aria-hidden="true"
            />
            <span className="inline-flex flex-col items-start leading-tight text-left">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{isAuraActive ? 'Show Default' : 'Show Aura'}</span>
              </span>
              <span
                className={`hidden sm:inline font-mono text-[9px] font-normal tracking-[0.12em] ${
                  isAuraActive ? 'text-[#FFD400]/80' : 'text-[#5C5C57]'
                }`}
              >
                {isAuraActive ? 'Click to reset' : 'Click to reveal'}
              </span>
            </span>
          </button>

          {/* Bottom-Right: VIEW PROJECTS -> */}
          <a
            href="#projects"
            className="pointer-events-auto inline-flex min-h-[38px] lg:min-h-11 items-center gap-1.5 rounded-full border border-[rgba(17,17,17,0.14)] bg-[rgba(242,241,236,0.88)] px-3 py-2 text-[10px] sm:px-4 sm:py-2 sm:text-[11px] font-semibold uppercase tracking-[0.11em] text-[#111111] backdrop-blur-md transition-colors hover:bg-[#111111] hover:text-[#F2F1EC] cursor-pointer whitespace-nowrap"
          >
            <span>View Projects</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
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
