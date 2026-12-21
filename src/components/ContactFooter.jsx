import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import TopographicContours from './TopographicContours';

export default function ContactFooter() {
  const { ref: sectionRef, revealState } = useScrollReveal();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE_DATA.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }

    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer className="section-dark relative overflow-hidden bg-[var(--ink)] text-[var(--paper)]">
      <TopographicContours variant="dark" />

      <section
        id="contact"
        tabIndex={-1}
        className="relative z-10 mx-auto max-w-6xl px-5 pt-20 pb-12 sm:px-8 sm:pt-28 sm:pb-14 outline-none"
      >
        <div
          ref={sectionRef}
          data-reveal={revealState}
          className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14"
        >
          {/* Left Column: Big Condensed LET'S WORK. (rinlayheang.me motif) */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--yellow)]">
              05 // LET&apos;S WORK
            </p>

            <h2 className="cond wipe-heading mt-4 text-[clamp(2.25rem,6vw,4.5rem)] text-[var(--paper)]">
              Let&rsquo;s build something meaningful together.
            </h2>

            <p className="prose-pretty mt-5 max-w-[50ch] text-[clamp(0.95rem,1.2vw,1.0625rem)] leading-relaxed text-[var(--ink-muted-dark)]">
              Open for software development, UI/UX design, and QA/QC internship opportunities or
              collaborative projects.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="cut-btn cut-btn-yellow min-h-[44px]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <a
                href={PROFILE_DATA.cvUrl}
                download={PROFILE_DATA.cvFileName}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--rule-dark)] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--paper)] transition-colors hover:border-[var(--yellow)] hover:text-[var(--yellow)]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Column: Stacked HUD Corner-Bracket Contact Cards */}
          <div className="space-y-3">
            {/* Copy-to-Clipboard Email HUD Card */}
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${PROFILE_DATA.email}`}
              className="group hud hud-dark flex min-h-[44px] w-full items-center justify-between gap-2.5 sm:gap-4 p-4 sm:p-5 text-left cursor-pointer"
            >
              <div className="min-w-0">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--yellow)]">
                  COPY EMAIL
                </span>
                <span className="mt-1 block break-all sm:break-normal font-mono text-[11.5px] min-[400px]:text-sm sm:text-base font-medium text-[var(--paper)]">
                  {copied ? 'Copied!' : PROFILE_DATA.email}
                </span>
              </div>
              <span className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[var(--rule-dark)] text-[var(--paper)] transition-colors group-hover:border-[var(--yellow)] group-hover:text-[var(--yellow)]">
                {copied ? (
                  <Check className="h-4 w-4 text-[var(--yellow)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>

            {/* Direct Mailto HUD Card */}
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="group hud hud-dark flex min-h-[44px] items-center justify-between gap-4 p-4 sm:p-5"
            >
              <div className="min-w-0">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--yellow)]">
                  EMAIL
                </span>
                <span className="mt-1 block break-all sm:break-normal text-sm sm:text-base font-semibold text-[var(--paper)]">
                  {PROFILE_DATA.email}
                </span>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-[var(--ink-muted-dark)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--yellow)]"
                aria-hidden="true"
              />
            </a>

            {/* LinkedIn HUD Card */}
            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hud hud-dark flex items-center justify-between gap-4 p-5"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <Linkedin className="h-5 w-5 shrink-0 text-[var(--yellow)]" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--yellow)]">
                    LINKEDIN
                  </span>
                  <span className="mt-0.5 block truncate text-sm sm:text-base font-semibold text-[var(--paper)]">
                    linkedin.com/in/marioauliarahman
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-[var(--ink-muted-dark)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--yellow)]"
                aria-hidden="true"
              />
            </a>

            {/* GitHub HUD Card */}
            <a
              href={PROFILE_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hud hud-dark flex items-center justify-between gap-4 p-5"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <Github className="h-5 w-5 shrink-0 text-[var(--yellow)]" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--yellow)]">
                    GITHUB
                  </span>
                  <span className="mt-0.5 block truncate text-sm sm:text-base font-semibold text-[var(--paper)]">
                    github.com/sayaio
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-[var(--ink-muted-dark)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--yellow)]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Minimalist Copyright Footer Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--rule-dark)] pt-7 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <span className="cond text-base tracking-tight text-[var(--paper)]">
              Muhammad Mario Auliarahman
            </span>
            <p className="text-xs text-[var(--ink-muted-dark)]">
              &copy; 2026 Muhammad Mario Auliarahman. Built with React &amp; Tailwind CSS.
            </p>
          </div>

          <a
            href="#top"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--rule-dark)] px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[var(--paper)] transition-colors hover:border-[var(--yellow)] hover:text-[var(--yellow)]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Accessible Live Region + Floating Copy Toast */}
      <div role="status" aria-live="polite" className="copy-toast pointer-events-none">
        {copied && (
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--yellow)]/50 bg-[var(--ink)] px-4 py-2 text-xs font-medium text-[var(--paper)] shadow-xl">
            <Check className="h-3.5 w-3.5 text-[var(--yellow)]" aria-hidden="true" />
            <span>Copied! {PROFILE_DATA.email}</span>
          </div>
        )}
      </div>
    </footer>
  );
}
