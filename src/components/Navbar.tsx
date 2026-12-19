import {Menu, X} from 'lucide-react';
import {useEffect, useRef, useState, type MouseEvent} from 'react';
import {PROFILE} from '@/src/data/portfolioData';
import {
  getHeaderOffset,
  getSectionTop,
  navigateToSection,
  SECTION_NAV_EVENT,
} from '@/src/utils/navigation';

const NAV_LINKS = [
  {label: 'Home', href: '#home', id: 'home'},
  {label: 'About', href: '#about', id: 'about'},
  {label: 'Education', href: '#education', id: 'education'},
  {label: 'Skills', href: '#skills', id: 'skills'},
  {label: 'Projects', href: '#projects', id: 'projects'},
  {label: 'Certificates', href: '#certifications', id: 'certifications'},
];

const SCROLL_SPY_IDS = [
  'home',
  'about',
  'education',
  'skills',
  'projects',
  'certifications',
  'contact',
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('home');
  const lockRef = useRef<{id: string; until: number} | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);

      const lock = lockRef.current;
      if (lock && Date.now() < lock.until) {
        return;
      }
      lockRef.current = null;

      // At very bottom of page, highlight Contact
      if (docHeight > 0 && scrollTop >= docHeight - 24) {
        setActiveSection('contact');
        return;
      }

      // Near top of page, highlight Home
      if (scrollTop < 120) {
        setActiveSection('home');
        return;
      }

      const headerOffset = getHeaderOffset();
      const probeY = scrollTop + headerOffset + 32;

      let current = 'home';
      for (const id of SCROLL_SPY_IDS) {
        if (id === 'home') continue;
        const el = document.getElementById(id);
        if (!el) continue;
        const top = getSectionTop(el);
        if (top <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScrollState);
    };

    const releaseLockOnManualInput = () => {
      if (lockRef.current) {
        lockRef.current = null;
      }
    };

    const handleNavEvent = (event: Event) => {
      const customEvent = event as CustomEvent<{id?: string}>;
      const targetId = customEvent.detail?.id;
      if (!targetId) return;
      if (SCROLL_SPY_IDS.includes(targetId)) {
        setActiveSection(targetId);
        lockRef.current = {id: targetId, until: Date.now() + 900};
      }
    };

    const handleHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId) {
        navigateToSection(hashId, {updateHash: false});
      }
    };

    // Handle initial deep-link hash on load
    const initialHash = window.location.hash.replace(/^#/, '');
    if (initialHash) {
      window.setTimeout(() => {
        navigateToSection(initialHash, {updateHash: false, behavior: 'auto'});
      }, 60);
    } else {
      updateScrollState();
    }

    window.addEventListener('scroll', handleScroll, {passive: true});
    window.addEventListener('resize', handleScroll, {passive: true});
    window.addEventListener('wheel', releaseLockOnManualInput, {passive: true});
    window.addEventListener('touchmove', releaseLockOnManualInput, {
      passive: true,
    });
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener(SECTION_NAV_EVENT, handleNavEvent);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('wheel', releaseLockOnManualInput);
      window.removeEventListener('touchmove', releaseLockOnManualInput);
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener(SECTION_NAV_EVENT, handleNavEvent);
    };
  }, []);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMobileOpen(false);
    if (SCROLL_SPY_IDS.includes(id)) {
      setActiveSection(id);
      lockRef.current = {id, until: Date.now() + 900};
    }
    navigateToSection(id);
  };

  const isContactActive = activeSection === 'contact';

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#050816]/90">
      <div
        data-navbar-bar
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6 lg:gap-8"
      >
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, 'home')}
          className="font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => handleNavClick(event, link.id)}
                className={`group relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gradient-to-r from-blue-400 to-purple-400 transition-transform duration-200 ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            aria-current={isContactActive ? 'page' : undefined}
            onClick={(event) => handleNavClick(event, 'contact')}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-white gradient-accent-button whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816] ${
              isContactActive
                ? 'ring-2 ring-blue-300/80 ring-offset-2 ring-offset-[#050816]'
                : ''
            }`}
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.08] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* GPU scroll progress bar */}
      <div
        aria-hidden="true"
        style={{transform: `scaleX(${scrollProgress})`}}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 transition-transform duration-75"
      />

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="border-t border-white/[0.08] bg-[#080d22] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => handleNavClick(event, link.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-slate-200 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-400"
                    />
                  )}
                </a>
              );
            })}
            <a
              href="#contact"
              aria-current={isContactActive ? 'page' : undefined}
              onClick={(event) => handleNavClick(event, 'contact')}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                isContactActive
                  ? 'bg-blue-500/20 text-white'
                  : 'text-blue-300 hover:bg-white/[0.04] hover:text-white'
              }`}
            >
              <span>Contact</span>
              {isContactActive && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-400"
                />
              )}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
