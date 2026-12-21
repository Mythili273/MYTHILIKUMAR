import {AnimatePresence, motion} from 'framer-motion';
import {Award, Briefcase, Calendar, Eye, ExternalLink, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {EXPERIENCES, type ExperienceItem} from '@/src/data/portfolioData';

export function Experience() {
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);

  useEffect(() => {
    if (!selectedExp) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedExp(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedExp]);

  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{opacity: 0, y: 16}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      >
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent">
          06 · Experience
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Experience
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Internships, industrial training, and practical technical experience.
        </p>
      </motion.div>

      {EXPERIENCES.length === 0 ? (
        <motion.div
          initial={{opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.46, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
          className="glass mt-10 rounded-3xl p-8 text-center sm:p-12"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-secondary text-accent">
            <Briefcase className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-display text-xl font-bold text-foreground">
            No work experience added yet
          </h2>
          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Internships, project roles, responsibilities, technologies, and supporting
            offer letters will appear here once added.
          </p>
          <p className="mt-4 font-mono text-xs text-muted-foreground">
            Editable in <span className="text-accent">src/data/portfolioData.ts</span>
          </p>
        </motion.div>
      ) : (
        <div className="mt-10 space-y-6">
          {EXPERIENCES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{
                duration: 0.46,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass glass-hover rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                <div className={item.certificateImageUrl ? 'lg:col-span-8' : 'lg:col-span-12'}>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-accent tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.duration}</span>
                    </span>
                    {item.grade && (
                      <>
                        <span aria-hidden="true" className="text-muted-foreground">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-foreground">
                          <Award className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          <span>{item.grade}</span>
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="mt-2.5 font-display text-xl font-bold text-foreground sm:text-2xl">
                    {item.role}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-foreground/85">
                    {item.organization}
                  </p>

                  {item.responsibilities.length > 0 && (
                    <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {item.responsibilities.map((resp) => (
                        <li key={resp} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.technologies.length > 0 && (
                    <p className="mt-5 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
                      Focus: {item.technologies.join(' · ')}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {item.certificateImageUrl && (
                      <button
                        type="button"
                        onClick={() => setSelectedExp(item)}
                        className="btn-brand inline-flex min-h-10 items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>
                    )}

                    {item.documentUrl && (
                      <a
                        href={item.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap shrink-0"
                      >
                        <span>{item.documentLabel || 'Supporting Document'}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {item.certificateImageUrl && (
                  <div className="lg:col-span-4">
                    <button
                      type="button"
                      onClick={() => setSelectedExp(item)}
                      aria-label={`Preview certificate for ${item.role}`}
                      className="group block w-full overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-md transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <img
                        src={item.certificateImageUrl}
                        alt={item.certificateImageAlt || `${item.role} certificate`}
                        referrerPolicy="no-referrer"
                        className="aspect-[3/4] w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Large certificate preview modal */}
      <AnimatePresence>
        {selectedExp && selectedExp.certificateImageUrl && (
          <motion.div
            key="exp-cert-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exp-cert-title"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={() => setSelectedExp(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              key="exp-cert-card"
              initial={{opacity: 0, scale: 0.96, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 12}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-background p-5 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setSelectedExp(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs text-accent tabular-nums">
                {selectedExp.duration}
                {selectedExp.grade ? ` · ${selectedExp.grade}` : ''}
              </p>
              <h2
                id="exp-cert-title"
                className="mt-1.5 pr-10 font-display text-xl font-bold text-foreground sm:text-2xl"
              >
                {selectedExp.role}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{selectedExp.organization}</p>

              <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-white p-2">
                <img
                  src={selectedExp.certificateImageUrl}
                  alt={selectedExp.certificateImageAlt || `${selectedExp.role} certificate`}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[70vh] w-auto rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
