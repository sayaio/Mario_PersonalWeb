import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';

const CENTER_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
];

const SCROLLSPY_IDS = ['top', 'about', 'skills', 'projects', 'experience', 'contact'];

export default function Navbar() {
  const popoverRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState('top');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      if (window.scrollY < Math.max(260, window.innerHeight * 0.45)) {
        setActiveId('top');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = SCROLLSPY_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < Math.max(260, window.innerHeight * 0.45)) {
          setActiveId('top');
          return;
        }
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

  useEffect(() => {
    const popEl = popoverRef.current;
    if (!popEl) return;
    const onToggle = (event) => setMenuOpen(event.newState === 'open');
    popEl.addEventListener('toggle', onToggle);
    return () => popEl.removeEventListener('toggle', onToggle);
  }, []);

  const closeMobileMenu = () => {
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
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#F2F1EC]"
      >
        Skip to main content
      </a>

      <header
        className={`hero-capsule-nav hero-sans flex h-12 items-center justify-between gap-4 px-4 sm:px-5 w-[calc(100%-2rem)] max-w-md md:w-auto md:max-w-none md:gap-7 whitespace-nowrap ${
          isScrolled ? 'is-scrolled' : ''
        }`}
      >
        {/* Left Brand */}
        <a
          href="#top"
          className="hero-display text-lg font-extrabold tracking-[-0.02em] text-[#111111] transition-opacity hover:opacity-75 whitespace-nowrap"
        >
          MARIO A.
        </a>

        {/* Desktop Center Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center">
          <ul className="hero-nav-links flex items-center gap-1">
            {CENTER_LINKS.map((item) => {
              const isCurrent = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`hero-capsule-link inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${
                      isCurrent ? 'is-active' : ''
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Action Pill (Desktop) */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-1 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-medium text-[#F2F1EC] transition-all duration-200 hover:bg-[#2A2A27] whitespace-nowrap"
        >
          <span>Contact</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        {/* Mobile Toggle (<768px) */}
        <button
          type="button"
          popoverTarget="hero-mobile-menu"
          popoverTargetAction="toggle"
          aria-controls="hero-mobile-menu"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(17,17,17,0.12)] bg-[#F2F1EC]/70 text-[#111111] transition-colors hover:bg-[rgba(17,17,17,0.06)] md:hidden cursor-pointer"
        >
          {menuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </header>

      {/* Mobile Dropdown Popover */}
      <nav
        ref={popoverRef}
        id="hero-mobile-menu"
        popover="auto"
        aria-label="Mobile navigation"
        className="hero-mobile-dropdown hero-sans md:hidden"
      >
        <ul className="space-y-0.5">
          {CENTER_LINKS.map((item) => {
            const isCurrent = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={closeMobileMenu}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isCurrent
                      ? 'bg-[rgba(17,17,17,0.07)] text-[#111111] font-semibold'
                      : 'text-[#5C5C57] hover:bg-[rgba(17,17,17,0.05)] hover:text-[#111111]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-3.5 w-3.5 opacity-45" aria-hidden="true" />
                </a>
              </li>
            );
          })}
          <li className="pt-1.5">
            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="flex items-center justify-between rounded-full bg-[#111111] px-4 py-2.5 text-sm font-medium text-[#F2F1EC] transition-colors hover:bg-[#2A2A27]"
            >
              <span>Contact</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
