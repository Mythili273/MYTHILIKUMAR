import {motion} from 'framer-motion';
import {ArrowRight, Compass, ExternalLink, FileText, Sparkles, Target, User} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {PROFILE, RESEARCH_PUBLICATION} from '@/src/data/portfolioData';
import {ROUTES} from '@/src/utils/navigation';

interface AboutProps {
  onViewResume: () => void;
}

export function About({onViewResume}: AboutProps) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{opacity: 0, y: 16}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      >
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent">
          01 · About
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
          About <span className="text-gradient">Me</span>
        </h1>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Left column */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
          className="min-w-0 lg:col-span-7"
        >
          <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            {PROFILE.introduction}
          </p>

          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
            Currently pursuing {PROFILE.education.degree} at{' '}
            <a
              href={PROFILE.education.institutionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent"
            >
              {PROFILE.education.institution}
            </a>
            , {PROFILE.education.institutionLocation}, maintaining a CGPA of{' '}
            <span className="font-mono font-semibold text-foreground tabular-nums">
              {PROFILE.education.cgpa}
            </span>{' '}
            ({PROFILE.education.cgpaNote}). Completed foundational schooling at{' '}
            <a
              href={PROFILE.education.school.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent"
            >
              {PROFILE.education.school.name}
            </a>
            .
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onViewResume}
              className="btn-brand inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>View Resume</span>
            </button>

            <Link
              to={ROUTES.projects}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>See my projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Key facts */}
          <div className="glass mt-10 rounded-2xl p-6 sm:p-7">
            <h2 className="font-display text-sm font-semibold tracking-wide text-foreground">
              Profile Details
            </h2>
            <dl className="mt-4 divide-y divide-border text-sm">
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs text-muted-foreground">Education</dt>
                <dd className="font-medium text-foreground sm:col-span-2">
                  {PROFILE.education.degree} ({PROFILE.education.period})
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs text-muted-foreground">College</dt>
                <dd className="sm:col-span-2">
                  <a
                    href={PROFILE.education.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent"
                  >
                    <span>{PROFILE.education.institution}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs text-muted-foreground">School</dt>
                <dd className="sm:col-span-2">
                  <a
                    href={PROFILE.education.school.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent"
                  >
                    <span>{PROFILE.education.school.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs text-muted-foreground">Location</dt>
                <dd className="font-medium text-foreground sm:col-span-2">
                  {PROFILE.education.institutionLocation}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs text-muted-foreground">CGPA</dt>
                <dd className="font-mono font-semibold text-accent tabular-nums sm:col-span-2">
                  {PROFILE.education.cgpa}{' '}
                  <span className="font-sans text-xs font-normal text-muted-foreground">
                    ({PROFILE.education.cgpaNote})
                  </span>
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 pt-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs text-muted-foreground">Research</dt>
                <dd className="font-medium text-foreground sm:col-span-2">
                  IJDDT {RESEARCH_PUBLICATION.year} Publication
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>

        {/* Right column: Portrait card */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.48, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
          className="min-w-0 lg:col-span-5"
        >
          <div className="glass overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-full max-w-[220px] rounded-full bg-brand p-[3px] shadow-xl">
                <div className="aspect-square w-full overflow-hidden rounded-full bg-secondary">
                  {!photoFailed ? (
                    <img
                      src={PROFILE.photoUrl}
                      alt={PROFILE.photoAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-secondary">
                      <User className="h-12 w-12 text-accent" aria-hidden="true" />
                    </div>
                  )}
                </div>
              </div>

              <h2 className="mt-5 font-display text-xl font-bold text-foreground">
                {PROFILE.name}
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                CSE Student · Aspiring Software Developer
              </p>

              <div className="mt-5 w-full border-t border-border pt-5">
                <p className="font-mono text-xs text-muted-foreground">Core Focus</p>
                <p className="mt-2 text-xs leading-relaxed text-foreground/90">
                  {PROFILE.heroFloatingTags.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Technical interests, career goals, strengths & currently learning */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="glass glass-hover rounded-3xl p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary text-accent">
            <Target className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-base font-bold text-foreground">
            Career Goal
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {PROFILE.aboutHighlights.careerGoal}
          </p>
        </div>

        <div className="glass glass-hover rounded-3xl p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary text-accent">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-base font-bold text-foreground">
            Interests &amp; Strengths
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {PROFILE.aboutHighlights.interests.join(' · ')}
          </p>
          <p className="mt-2.5 border-t border-border pt-2.5 font-mono text-xs text-muted-foreground">
            {PROFILE.aboutHighlights.strengths.join(' · ')}
          </p>
        </div>

        <div className="glass glass-hover rounded-3xl p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary text-accent">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-base font-bold text-foreground">
            Currently Learning
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {PROFILE.aboutHighlights.currentlyLearning}
          </p>
        </div>
      </div>
    </section>
  );
}
