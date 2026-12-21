import {AnimatePresence, motion} from 'framer-motion';
import {Download, X} from 'lucide-react';
import {useEffect} from 'react';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  RESEARCH_PUBLICATION,
  SKILL_CATEGORIES,
} from '@/src/data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
}

export function ResumeModal({open, onClose, onDownloadPdf}: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            key="resume-modal-card"
            initial={{opacity: 0, scale: 0.96, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96, y: 12}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-background p-6 shadow-2xl sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  {PROFILE.name}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {PROFILE.role} · {PROFILE.email}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="btn-brand inline-flex min-h-10 items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-6 text-sm text-muted-foreground">
              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wide text-accent">
                  Profile
                </h3>
                <p className="mt-2 leading-relaxed">{PROFILE.introduction}</p>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wide text-accent">
                  Education
                </h3>
                <p className="mt-2 font-semibold text-foreground">
                  {PROFILE.education.degree} ({PROFILE.education.period})
                </p>
                <p className="mt-0.5">
                  <a
                    href={PROFILE.education.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-accent/50 underline-offset-4 hover:text-accent"
                  >
                    {PROFILE.education.institution}
                  </a>{' '}
                  · {PROFILE.education.institutionLocation} · CGPA: {PROFILE.education.cgpa} (
                  {PROFILE.education.cgpaNote})
                </p>
                <p className="mt-1">
                  School:{' '}
                  <a
                    href={PROFILE.education.school.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline decoration-accent/50 underline-offset-4 hover:text-accent"
                  >
                    {PROFILE.education.school.name}
                  </a>
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wide text-accent">
                  Technical Skills
                </h3>
                <div className="mt-2 space-y-1.5">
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

              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wide text-accent">
                  Projects
                </h3>
                <div className="mt-2 space-y-3">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <p className="font-semibold text-foreground">
                        {project.title}
                        {project.subtitle ? ` — ${project.subtitle}` : ''}{' '}
                        <span className="font-mono text-xs font-normal text-muted-foreground">
                          ({project.classification})
                        </span>
                      </p>
                      <p className="mt-0.5">{project.summary}</p>
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-block text-xs text-accent hover:underline"
                        >
                          {project.liveDemoUrl}
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-block text-xs text-accent hover:underline"
                        >
                          {project.githubUrl}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {EXPERIENCES.length > 0 && (
                <div>
                  <h3 className="font-mono text-xs font-semibold tracking-wide text-accent">
                    Experience
                  </h3>
                  <div className="mt-2 space-y-4">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id} className="rounded-2xl border border-border bg-card/50 p-4">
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
                          <ul className="mt-2 space-y-1 text-xs leading-relaxed">
                            {exp.responsibilities.map((resp) => (
                              <li key={resp}>• {resp}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wide text-accent">
                  Research Publication
                </h3>
                <p className="mt-2 font-semibold text-foreground">
                  {RESEARCH_PUBLICATION.title}
                </p>
                <p>
                  {RESEARCH_PUBLICATION.journal}, {RESEARCH_PUBLICATION.year}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wide text-accent">
                  Certifications
                </h3>
                <ul className="mt-2 space-y-1.5">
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
