import {FileText, Mail} from 'lucide-react';
import {Link} from 'react-router-dom';
import {GitHubIcon, LeetCodeIcon, LinkedInIcon} from '@/src/components/SocialIcons';
import {PROFILE} from '@/src/data/portfolioData';
import {ROUTES, scrollToTopInstant} from '@/src/utils/navigation';

const QUICK_LINKS = [
  {label: 'Home', to: ROUTES.home},
  {label: 'About', to: ROUTES.about},
  {label: 'Education', to: ROUTES.education},
  {label: 'Skills', to: ROUTES.skills},
  {label: 'Projects', to: ROUTES.projects},
  {label: 'Achievements', to: ROUTES.achievements},
  {label: 'Experience', to: ROUTES.experience},
  {label: 'Certifications', to: ROUTES.certifications},
  {label: 'Research', to: ROUTES.research},
  {label: 'Contact', to: ROUTES.contact},
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link
              to={ROUTES.home}
              onClick={scrollToTopInstant}
              className="inline-flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.16em] text-foreground"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand font-display text-xs font-bold tracking-normal text-white"
              >
                MK
              </span>
              <span>
                MYTHILI <span className="text-accent">KUMAR</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Transforming ideas into practical digital applications.
            </p>
            <p className="mt-2 font-mono text-xs text-muted-foreground">
              CSE Student · Aspiring Software Developer
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-foreground">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={scrollToTopInstant}
                    className="text-muted-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-foreground">
              Connect
            </h3>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.socials[1].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.socials[2].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <LeetCodeIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <Link
              to={ROUTES.resume}
              onClick={scrollToTopInstant}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Digital Resume</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; <span className="tabular-nums">2026</span> {PROFILE.name}. All Rights Reserved.
          </p>
          <p className="font-mono text-[11px] tabular-nums">
            B.E. CSE · 2024–2028
          </p>
        </div>
      </div>
    </footer>
  );
}
