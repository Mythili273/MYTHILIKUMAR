import {Download, Menu, X} from 'lucide-react';
import {useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {ThemeToggle} from '@/src/components/ThemeToggle';
import {ROUTES, scrollToTopInstant} from '@/src/utils/navigation';

interface NavbarProps {
  onDownloadResume: () => void;
}

const NAV_LINKS = [
  {label: 'Home', to: ROUTES.home},
  {label: 'About', to: ROUTES.about},
  {label: 'Education', to: ROUTES.education},
  {label: 'Skills', to: ROUTES.skills},
  {label: 'Projects', to: ROUTES.projects},
  {label: 'Achievements', to: ROUTES.achievements},
  {label: 'Experience', to: ROUTES.experience},
  {label: 'Certifications', to: ROUTES.certifications},
  {label: 'Contact', to: ROUTES.contact},
];

export function Navbar({onDownloadResume}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {pathname} = useLocation();

  const handleNavClick = () => {
    setMobileOpen(false);
    scrollToTopInstant();
  };

  const isRouteActive = (to: string) =>
    to === ROUTES.home
      ? pathname === ROUTES.home
      : pathname === to || (to === ROUTES.achievements && pathname === ROUTES.research);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6"
      >
        {/* Brand monogram + wordmark */}
        <Link
          to={ROUTES.home}
          onClick={handleNavClick}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md font-display text-xs font-bold tracking-[0.14em] uppercase text-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand font-display text-xs font-bold tracking-normal text-white shadow-sm"
          >
            MK
          </span>
          <span>
            MYTHILI <span className="text-accent">KUMAR</span>
          </span>
        </Link>

        {/* All 9 navigation links matching reference */}
        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = isRouteActive(link.to);
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={handleNavClick}
                  className={`inline-flex whitespace-nowrap rounded-full px-2 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-2.5 xl:text-[13px] ${
                    isActive
                      ? 'bg-secondary text-accent'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Download Resume + Theme toggle + Mobile menu */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onDownloadResume}
            className="btn-brand hidden min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary/70 text-foreground transition-colors hover:border-accent/50 hover:text-accent lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background/95 px-5 py-4 backdrop-blur-md lg:hidden"
        >
          <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {NAV_LINKS.map((link) => {
              const isActive = isRouteActive(link.to);
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-secondary text-accent'
                        : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              );
            })}
            <li className="sm:col-span-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadResume();
                }}
                className="btn-brand inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
