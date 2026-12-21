import { useRef, useState } from 'react';
import {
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
import TopographicContours from './TopographicContours';

export default function HeroSection() {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isPinnedSwap, setIsPinnedSwap] = useState(false);

  const isSwapped = isHovering || isPinnedSwap;

  const updateTilt = (clientX, clientY) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;
    const clampedX = Math.max(0, Math.min(1, px));
    const clampedY = Math.max(0, Math.min(1, py));

    const ry = (clampedX - 0.5) * 9;
    const rx = (0.5 - clampedY) * 9;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      card.style.setProperty('--mx', `${(clampedX * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(clampedY * 100).toFixed(1)}%`);
    });
  };

  const resetTilt = () => {
    const card = cardRef.current;
    if (!card) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--mx', '50%');
    card.style.setProperty('--my', '50%');
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType !== 'touch') {
      setIsHovering(true);
    }
  };

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'touch') {
      updateTilt(e.clientX, e.clientY);
    }
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
    resetTilt();
  };

  const handleCardTap = (e) => {
    if (e.pointerType === 'touch') {
      setIsPinnedSwap((prev) => !prev);
    }
  };

  return (
    <section
      id="top"
      tabIndex={-1}
      className="relative overflow-hidden bg-[var(--paper)] pt-6 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24 outline-none"
    >
      <TopographicContours variant="light" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.94fr_0.74fr] lg:gap-8">
          {/* Left Column: Identity, Metadata Rows, Intro, CTAs & Socials */}
          <div className="order-2 lg:order-1 flex flex-col items-start">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--paper-card)] px-3 py-1 text-[11px] sm:text-xs font-medium text-[var(--ink-soft)]">
              <span
                className="inline-flex h-2 w-2 shrink-0 rounded-full bg-[var(--teal)]"
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--ink)]">
                Open to Opportunities
              </span>
            </div>

            <h1 className="cond mt-5 text-[clamp(2.45rem,5.2vw,3.95rem)] text-[var(--ink)]">
              <span className="block">{PROFILE_DATA.firstLineName}</span>
              <span className="block text-[var(--teal)]">{PROFILE_DATA.lastLineName}</span>
            </h1>

            <p className="mt-4 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink-soft)]">
              {PROFILE_DATA.tagline}
            </p>

            {/* Condensed Metadata Rows (rinlayheang.me style) */}
            <ul className="mt-4 space-y-1.5 text-xs font-mono uppercase tracking-[0.06em] text-[var(--ink)]">
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--teal)]" aria-hidden="true" />
                <span>Bandung, Indonesia</span>
              </li>
              <li className="flex items-center gap-2">
                <GraduationCap
                  className="h-3.5 w-3.5 shrink-0 text-[var(--teal)]"
                  aria-hidden="true"
                />
                <span>B.Sc. Informatics — Telkom University</span>
              </li>
              <li className="flex items-center gap-2">
                <Code2 className="h-3.5 w-3.5 shrink-0 text-[var(--teal)]" aria-hidden="true" />
                <span>UI/UX Design • Full-Stack • QA / QC</span>
              </li>
            </ul>

            <p className="prose-pretty mt-5 max-w-[46ch] text-[15px] leading-relaxed text-[var(--ink-soft)] sm:text-base">
              {PROFILE_DATA.intro}
            </p>

            {/* Primary Chamfered CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE_DATA.cvUrl}
                download={PROFILE_DATA.cvFileName}
                className="cut-btn cut-btn-primary"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <a href="#contact" className="cut-btn cut-btn-outline">
                <span>Let&apos;s Work</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Social Links (Icon + Label) */}
            <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-[var(--rule)] pt-5 w-full">
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--rule)] bg-[var(--paper-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--rule)] bg-[var(--paper-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--rule)] bg-[var(--paper-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Center Column: Interactive Portrait Card with Golden Aura Swap */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="w-full max-w-[360px]">
              <div
                ref={cardRef}
                data-active={isSwapped ? 'true' : 'false'}
                onPointerEnter={handlePointerEnter}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                onPointerUp={handleCardTap}
                className="hud profile-card-tilt relative overflow-hidden rounded-2xl bg-[var(--frame-bg)] shadow-[0_20px_48px_-18px_rgba(11,16,38,0.16)] select-none"
                style={{ '--mx': '50%', '--my': '50%', '--rx': '0deg', '--ry': '0deg' }}
              >
                {/* Architectural grid & golden aura glow */}
                <div className="profile-card-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{
                    opacity: isSwapped ? 1 : 0.4,
                    background: isSwapped
                      ? 'radial-gradient(280px circle at var(--mx) var(--my), rgba(255, 212, 59, 0.42), rgba(10, 122, 140, 0.14) 55%, transparent 78%)'
                      : 'radial-gradient(260px circle at var(--mx) var(--my), rgba(248, 247, 243, 0.72), transparent 70%)',
                  }}
                  aria-hidden="true"
                />

                {/* Top Editorial Metadata Strip */}
                <div className="relative z-10 flex items-center justify-between px-4 pt-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">
                  <span>PORTRAIT // 01</span>
                  <span className={isSwapped ? 'font-semibold text-[var(--teal)]' : ''}>
                    {isSwapped ? 'PY + GO AURA' : 'BANDUNG, ID'}
                  </span>
                </div>

                {/* Dual-layer stacked cutout portraits */}
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={PROFILE_DATA.defaultPhoto}
                    alt="Muhammad Mario Auliarahman wearing navy Informatics jacket"
                    width={2099}
                    height={3148}
                    fetchPriority="high"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-bottom transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isSwapped ? 'opacity-0 scale-[1.02]' : 'opacity-100 scale-100'
                    }`}
                  />
                  <img
                    src={PROFILE_DATA.hoverPhoto}
                    alt="Stylized metallic portrait of Muhammad Mario Auliarahman with Python snake and Golang gopher"
                    width={1684}
                    height={2528}
                    fetchPriority="low"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-bottom transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isSwapped ? 'opacity-100 scale-[1.02]' : 'opacity-0 scale-[0.98]'
                    }`}
                  />
                </div>

                {/* Bottom Interactive Switch Pill (rinlayheang.me Show Aura pattern) */}
                <div className="relative z-10 flex items-center justify-between gap-2 border-t border-[var(--rule)] bg-[var(--paper)]/90 px-4 py-2.5 backdrop-blur-sm">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--ink-soft)]">
                    {isSwapped ? 'Python & Golang Mode' : 'Hover or tap portrait'}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsPinnedSwap((prev) => !prev);
                    }}
                    aria-pressed={isPinnedSwap}
                    aria-label="Toggle alternate stylized portrait"
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                      isSwapped
                        ? 'bg-[var(--ink)] text-[var(--yellow)]'
                        : 'border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)] hover:border-[var(--teal)] hover:text-[var(--teal)]'
                    }`}
                  >
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>{isPinnedSwap ? 'Show Default' : 'Show Aura'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Stacked HUD Telemetry Cards (rinlayheang.me motif) */}
          <div className="order-3 grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:grid-cols-1">
            {/* Telemetry 1: Currently */}
            <div className="hud p-4 sm:p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--teal)]">
                {HERO_TELEMETRY.currently.label}
              </p>
              <p className="mt-1.5 text-sm font-bold tracking-tight text-[var(--ink)]">
                {HERO_TELEMETRY.currently.title}
              </p>
              <p className="mt-1 text-xs text-[var(--ink-soft)]">
                {HERO_TELEMETRY.currently.subtitle}
              </p>
            </div>

            {/* Telemetry 2: Latest Project */}
            <a
              href="#projects"
              className="hud block p-4 sm:p-5 transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--teal)]">
                  {HERO_TELEMETRY.latestProject.label}
                </p>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--teal)]" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-sm font-bold tracking-tight text-[var(--ink)]">
                {HERO_TELEMETRY.latestProject.title}
              </p>
              <p className="mt-1 text-xs text-[var(--ink-soft)]">
                {HERO_TELEMETRY.latestProject.subtitle}
              </p>
              {/* Subtle telemetry sparkline matching rinlayheang.me */}
              <svg
                viewBox="0 0 180 28"
                className="mt-3 h-6 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 22L28 18L52 20L76 11L104 14L130 6L154 9L178 3"
                  stroke="#0A7A8C"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="178" cy="3" r="2.5" fill="#FFD43B" stroke="#0B1026" strokeWidth="1" />
              </svg>
            </a>

            {/* Telemetry 3: At a Glance */}
            <div className="hud p-4 sm:p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--teal)]">
                {HERO_TELEMETRY.atAGlance.label}
              </p>
              <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-[var(--rule)] pt-3">
                {HERO_TELEMETRY.atAGlance.stats.map((item) => (
                  <div key={item.label}>
                    <dd className="cond text-xl sm:text-2xl text-[var(--ink)]">{item.value}</dd>
                    <dt className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--ink-soft)]">
                      {item.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
