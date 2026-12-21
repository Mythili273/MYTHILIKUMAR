import {motion} from 'framer-motion';
import {
  Award,
  BookOpen,
  ExternalLink,
  GraduationCap,
  MapPin,
  School,
} from 'lucide-react';
import {useState} from 'react';
import {PROFILE, RESEARCH_PUBLICATION} from '@/src/data/portfolioData';

function InstitutionLogo({
  src,
  alt,
  fallback,
  accent = false,
}: {
  src: string;
  alt: string;
  fallback: 'college' | 'school';
  accent?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-white p-1.5 shadow-sm">
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
        accent
          ? 'bg-brand text-white shadow-md'
          : 'border border-border bg-secondary text-accent'
      }`}
    >
      {fallback === 'college' ? (
        <GraduationCap className="h-6 w-6" aria-hidden="true" />
      ) : (
        <School className="h-6 w-6" aria-hidden="true" />
      )}
    </div>
  );
}

export function EducationPage() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{opacity: 0, y: 16}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      >
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent">
          02 · Education
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
          My Academic <span className="text-gradient">Journey</span>
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Building knowledge, developing skills, and shaping my future.
        </p>
      </motion.div>

      {/* Verified overview strip */}
      <motion.div
        initial={{opacity: 0, y: 14}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.46, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        <div className="glass rounded-2xl p-6">
          <p className="font-display text-3xl font-bold text-accent tabular-nums">02</p>
          <p className="mt-1.5 text-sm text-muted-foreground">Educational Institutions</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <p className="font-display text-3xl font-bold text-accent tabular-nums">
            {PROFILE.education.cgpa}
          </p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Current CGPA ({PROFILE.education.cgpaNote})
          </p>
        </div>
        <div className="glass rounded-2xl p-6">
          <p className="font-display text-3xl font-bold text-accent tabular-nums">2028</p>
          <p className="mt-1.5 text-sm text-muted-foreground">Expected Graduation</p>
        </div>
      </motion.div>

      {/* Numbered institution cards */}
      <div className="mt-10 space-y-6">
        {/* 01 — College */}
        <motion.article
          initial={{opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.48, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
          className="glass glass-hover rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4 sm:gap-5">
              <InstitutionLogo
                src={PROFILE.education.institutionLogoUrl}
                alt={`${PROFILE.education.institution} logo`}
                fallback="college"
                accent
              />

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted-foreground tabular-nums">
                  <span className="font-semibold text-accent">01</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.education.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.education.status}</span>
                </div>

                <h2 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
                  {PROFILE.education.degree}
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-foreground/90 sm:text-base">
                  {PROFILE.education.institution}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{PROFILE.education.institutionLocation}</span>
                </p>

                <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
                  Core undergraduate engineering curriculum in computer science, algorithms,
                  software development, and database systems. Maintaining a CGPA of{' '}
                  <span className="font-mono font-semibold text-foreground tabular-nums">
                    {PROFILE.education.cgpa}
                  </span>{' '}
                  ({PROFILE.education.cgpaNote}).
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span className="tabular-nums">CGPA {PROFILE.education.cgpa}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>IJDDT {RESEARCH_PUBLICATION.year} Publication</span>
                  </span>
                </div>
              </div>
            </div>

            <a
              href={PROFILE.education.institutionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-border bg-secondary/60 px-5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>Visit College Website</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.article>

        {/* 02 — School */}
        <motion.article
          initial={{opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.48, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
          className="glass glass-hover rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4 sm:gap-5">
              <InstitutionLogo
                src={PROFILE.education.school.logoUrl}
                alt={`${PROFILE.education.school.name} logo`}
                fallback="school"
              />

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted-foreground">
                  <span className="font-semibold text-accent">02</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.education.school.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.education.school.status}</span>
                </div>

                <h2 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
                  {PROFILE.education.school.name}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-foreground/85">
                  {PROFILE.education.school.qualification}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{PROFILE.education.school.location}</span>
                </p>

                <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
                  Foundational schooling completed prior to undergraduate Computer Science and
                  Engineering studies. Update board, location, and academic years anytime in{' '}
                  <span className="font-mono text-xs text-accent">
                    src/data/portfolioData.ts
                  </span>
                  .
                </p>
              </div>
            </div>

            <a
              href={PROFILE.education.school.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-border bg-secondary/60 px-5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>View School Page</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
