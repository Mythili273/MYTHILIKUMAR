import {motion} from 'framer-motion';
import {Briefcase, Calendar, ExternalLink} from 'lucide-react';
import {EXPERIENCES} from '@/src/data/portfolioData';

export function Experience() {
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
          Internships, technical roles, and practical industry experience.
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
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-accent inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.duration}</span>
                  </p>
                  <h2 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
                    {item.role}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-foreground/85">
                    {item.organization}
                  </p>
                </div>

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

              {item.responsibilities.length > 0 && (
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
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
                  {item.technologies.join(' · ')}
                </p>
              )}
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
