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
        className={`hero-capsule-nav hero-sans flex h-12 items-center justify-between gap-4 px-3.5 sm:px-5 w-[calc(100%-2rem)] max-w-md lg:w-auto lg:max-w-none lg:gap-7 whitespace-nowrap ${
          isScrolled ? 'is-scrolled' : ''
        }`}
      >
        {/* Left Brand */}
        <a
          href="#top"
          className="hero-display shrink-0 pl-1 text-lg font-extrabold tracking-[-0.02em] text-[#111111] transition-opacity hover:opacity-75 whitespace-nowrap"
        >
          MARIO A.
        </a>

        {/* Desktop Center Links (>=1024px) */}
        <nav aria-label="Primary" className="hidden shrink-0 lg:flex items-center">
          <ul className="hero-nav-links flex shrink-0 items-center gap-1">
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

        {/* Right Action Pill (Desktop >=1024px) */}
        <a
          href="#contact"
          className="hidden shrink-0 lg:inline-flex items-center gap-1 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-medium text-[#F2F1EC] transition-all duration-200 hover:bg-[#2A2A27] whitespace-nowrap"
        >
          <span>Contact</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        {/* Tablet & Mobile Toggle (<1024px, min 44x44px tap target) */}
        <button
          type="button"
          popoverTarget="hero-mobile-menu"
          popoverTargetAction="toggle"
          aria-controls="hero-mobile-menu"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[rgba(17,17,17,0.06)] lg:hidden cursor-pointer -mr-1.5"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </header>

      {/* Tablet & Mobile Dropdown Drawer (<1024px) */}
      <nav
        ref={popoverRef}
        id="hero-mobile-menu"
        popover="auto"
        aria-label="Mobile navigation"
        className="hero-mobile-dropdown hero-sans lg:hidden"
      >
        <ul className="divide-y divide-[rgba(17,17,17,0.08)]">
          {CENTER_LINKS.map((item) => {
            const isCurrent = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={closeMobileMenu}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`flex min-h-[44px] items-center justify-between px-4 py-2.5 text-sm font-medium transition-colors rounded-lg ${
                    isCurrent
                      ? 'bg-[rgba(17,17,17,0.07)] text-[#111111] font-semibold'
                      : 'text-[#5C5C57] hover:bg-[rgba(17,17,17,0.04)] hover:text-[#111111]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 opacity-45" aria-hidden="true" />
                </a>
              </li>
            );
          })}
          <li className="pt-2 border-t border-[rgba(17,17,17,0.09)] mt-1">
            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="flex min-h-[44px] items-center justify-between rounded-full bg-[#111111] px-4 py-2.5 text-sm font-medium text-[#F2F1EC] transition-colors hover:bg-[#2A2A27]"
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
