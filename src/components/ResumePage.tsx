import {Download, ExternalLink, Printer} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  RESEARCH_PUBLICATION,
  SKILL_CATEGORIES,
} from '@/src/data/portfolioData';

interface ResumePageProps {
  onDownloadPdf: () => void;
}

export function ResumePage({onDownloadPdf}: ResumePageProps) {
  return (
    <section id="resume" className="mx-auto max-w-4xl px-5 py-14 sm:px-6 sm:py-18">
      {/* Toolbar (hidden when printing) */}
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent">
            Digital Resume
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
            Resume — {PROFILE.name}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print Resume</span>
          </button>

          <button
            type="button"
            onClick={onDownloadPdf}
            className="btn-brand inline-flex min-h-10 items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Print-friendly Resume Sheet */}
      <article className="glass print-sheet rounded-3xl p-7 sm:p-10">
        <header className="border-b border-border pb-6">
          <h2 className="font-display text-3xl font-bold text-foreground">
            {PROFILE.name}
          </h2>
          <p className="mt-1.5 text-sm font-medium text-accent">{PROFILE.role}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
            <a href={`mailto:${PROFILE.email}`} className="hover:text-accent">
              {PROFILE.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.socials[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              github.com/Mythili273
            </a>
          </div>
        </header>

        <div className="mt-7 space-y-8 text-sm">
          {/* Summary */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.14em] uppercase text-accent">
              Profile
            </h3>
            <p className="mt-2.5 leading-relaxed text-muted-foreground">
              {PROFILE.introduction}
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.14em] uppercase text-accent">
              Education
            </h3>
            <div className="mt-3 space-y-4">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-foreground">
                    {PROFILE.education.degree}
                  </p>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {PROFILE.education.period}
                  </span>
                </div>
                <p className="mt-0.5 text-muted-foreground">
                  <a
                    href={PROFILE.education.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    <span>{PROFILE.education.institution}</span>
                    <ExternalLink className="no-print h-3 w-3" aria-hidden="true" />
                  </a>{' '}
                  · {PROFILE.education.institutionLocation} · CGPA: {PROFILE.education.cgpa} (
                  {PROFILE.education.cgpaNote})
                </p>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-foreground">
                    {PROFILE.education.school.name}
                  </p>
                  <span className="font-mono text-xs text-muted-foreground">
                    {PROFILE.education.school.status}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {PROFILE.education.school.qualification}
                </p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.14em] uppercase text-accent">
              Technical Skills
            </h3>
            <div className="mt-3 space-y-2 text-muted-foreground">
              {SKILL_CATEGORIES.map((category) => (
                <p key={category.id}>
                  <span className="font-semibold text-foreground">{category.title}: </span>
                  <span>
                    {category.items
                      .map((item) =>
                        item.detail ? `${item.name} (${item.detail})` : item.name,
                      )
                      .join(', ')}
                  </span>
                </p>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.14em] uppercase text-accent">
              Projects
            </h3>
            <div className="mt-3 space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-foreground">
                      {project.title}
                      {project.subtitle ? ` — ${project.subtitle}` : ''}
                    </p>
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.classification}
                    </span>
                  </div>
                  <p className="mt-1 text-muted-foreground">{project.summary}</p>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline"
                      >
                        Live: {project.liveDemoUrl}
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline"
                      >
                        GitHub: {project.githubUrl}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.14em] uppercase text-accent">
              Experience
            </h3>
            {EXPERIENCES.length === 0 ? (
              <p className="mt-2 text-xs text-muted-foreground">
                No work experience entries added yet.
              </p>
            ) : (
              <div className="mt-3 space-y-4">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-foreground">
                        {exp.role} — {exp.organization}
                      </p>
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {exp.duration}
                      </span>
                    </div>
                    {exp.grade && (
                      <p className="mt-0.5 font-mono text-xs text-accent tabular-nums">
                        {exp.grade}
                      </p>
                    )}
                    {exp.responsibilities.length > 0 && (
                      <ul className="mt-1.5 space-y-1 text-xs text-muted-foreground">
                        {exp.responsibilities.map((resp) => (
                          <li key={resp}>• {resp}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Research Publication */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.14em] uppercase text-accent">
              Research Publication
            </h3>
            <p className="mt-2 font-semibold text-foreground">
              {RESEARCH_PUBLICATION.title}
            </p>
            <p className="mt-0.5 text-muted-foreground">
              {RESEARCH_PUBLICATION.journal} · {RESEARCH_PUBLICATION.year}
            </p>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.14em] uppercase text-accent">
              Achievements
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-muted-foreground">
              {ACHIEVEMENTS.map((item) => (
                <li key={item.id}>
                  <span className="font-semibold text-foreground">{item.title}: </span>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.14em] uppercase text-accent">
              Certifications
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-muted-foreground">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.id}>
                  <span className="font-semibold text-foreground">
                    {cert.issuerOrProgram}
                  </span>{' '}
                  — {cert.title}
                  {cert.yearOrEdition ? ` (${cert.yearOrEdition})` : ''}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </section>
  );
}
