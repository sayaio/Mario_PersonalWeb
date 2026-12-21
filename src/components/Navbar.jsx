import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar() {
  const sentinelRef = useRef(null);
  const popoverRef = useRef(null);
  const lastScrollY = useRef(0);
  const [isStuck, setIsStuck] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeId, setActiveId] = useState('top');
  const [menuOpen, setMenuOpen] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const supportsScrollTargetGroup =
    typeof window !== 'undefined' &&
    Boolean(window.CSS?.supports?.('scroll-target-group: auto'));

  // Sticky backdrop detection
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStuck(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Hide-on-scroll-down / show-on-scroll-up (matches rinlayheang.me floating pill)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 120 || menuOpen || focusInside) {
        setIsHidden(false);
      } else if (y > lastScrollY.current + 12) {
        setIsHidden(true);
      } else if (y < lastScrollY.current - 12) {
        setIsHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen, focusInside]);

  // Scrollspy tracking + aria-current sync
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    if (supportsScrollTargetGroup) {
      const syncFromTargetCurrent = () => {
        const current = document.querySelector('.nav-scrollspy-group a:target-current');
        if (current) {
          const href = current.getAttribute('href')?.replace('#', '');
          if (href) setActiveId(href);
        }
      };
      syncFromTargetCurrent();
      document.addEventListener('scrollend', syncFromTargetCurrent);
      return () => document.removeEventListener('scrollend', syncFromTargetCurrent);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Sync aria-expanded with native Popover toggle event
  useEffect(() => {
    const popEl = popoverRef.current;
    if (!popEl) return;

    const onToggle = (event) => {
      setMenuOpen(event.newState === 'open');
    };
    popEl.addEventListener('toggle', onToggle);
    return () => popEl.removeEventListener('toggle', onToggle);
  }, []);

  const handleMobileNavClick = () => {
    const popEl = popoverRef.current;
    if (popEl && typeof popEl.hidePopover === 'function') {
      try {
        popEl.hidePopover();
      } catch {
        // Ignore if already closed
      }
    }
  };

  return (
    <>
      <div ref={sentinelRef} className="h-px w-full pointer-events-none" aria-hidden="true" />
      <header
        onFocusCapture={() => {
          setFocusInside(true);
          setIsHidden(false);
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setFocusInside(false);
          }
        }}
        className={`floating-nav-wrap ${isStuck ? 'is-stuck' : ''} ${
          isHidden ? 'is-hidden' : ''
        }`}
      >
        <a
          href="#main-content"
          className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--paper)]"
        >
          Skip to main content
        </a>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="floating-nav-pill flex h-14 items-center justify-between gap-3 px-3 sm:px-4">
            <a
              href="#top"
              className="group inline-flex items-center gap-2.5 rounded-full py-1 pr-2 text-sm font-semibold tracking-tight text-[var(--ink)] transition-opacity hover:opacity-85"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ink)] font-mono text-xs font-semibold text-[var(--paper)] transition-colors duration-200 group-hover:bg-[var(--teal)]">
                MM
              </span>
              <span className="hidden sm:inline font-semibold tracking-tight">
                Mario Auliarahman
              </span>
            </a>

            <nav aria-label="Primary" className="flex items-center">
              <ul className="nav-scrollspy-group hidden md:flex items-center gap-0.5">
                {NAV_ITEMS.map((item) => {
                  const isContact = item.id === 'contact';
                  const isCurrent = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={isCurrent ? 'true' : undefined}
                        className={
                          isContact
                            ? 'ml-2 inline-flex items-center gap-1 rounded-full bg-[var(--ink)] px-4 py-1.5 text-xs font-semibold text-[var(--paper)] transition-colors hover:bg-[var(--teal)]'
                            : `nav-scrollspy-link inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--ink-soft)] hover:bg-[rgb(10_122_140_/_0.08)] hover:text-[var(--ink)] ${
                                !supportsScrollTargetGroup && isCurrent ? 'target-current' : ''
                              }`
                        }
                      >
                        <span>{item.label}</span>
                        {isContact && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                      </a>
                    </li>
                  );
                })}
              </ul>

              {/* Mobile Popover Trigger */}
              <div className="flex items-center gap-2 md:hidden">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--ink)] px-3.5 py-1.5 text-xs font-semibold text-[var(--paper)] transition-colors hover:bg-[var(--teal)]"
                >
                  <span>Let&apos;s Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  popoverTarget="mobile-nav-menu"
                  popoverTargetAction="toggle"
                  aria-controls="mobile-nav-menu"
                  aria-expanded={menuOpen}
                  aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)] cursor-pointer"
                >
                  {menuOpen ? (
                    <X className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Menu className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </nav>
          </div>
        </div>

        <ul
          ref={popoverRef}
          id="mobile-nav-menu"
          popover="auto"
          aria-label="Mobile navigation"
          className="mobile-nav-popover md:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={handleMobileNavClick}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    item.id === 'contact'
                      ? 'mt-1.5 bg-[var(--ink)] text-[var(--paper)]'
                      : isCurrent
                      ? 'bg-[rgb(10_122_140_/_0.1)] text-[var(--teal)] font-semibold'
                      : 'text-[var(--ink-soft)] hover:bg-[var(--paper-alt)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] opacity-65">#{item.id}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </header>
    </>
  );
}
