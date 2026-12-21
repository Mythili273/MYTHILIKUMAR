import {AnimatePresence, motion} from 'framer-motion';
import {ArrowUpRight, ExternalLink, Layers, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {PROJECTS, type ProjectItem} from '@/src/data/portfolioData';

function ProjectImage({project}: {project: ProjectItem}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-secondary">
      {!failed ? (
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-secondary p-6 text-center">
          <Layers className="h-8 w-8 text-accent" aria-hidden="true" />
          <p className="font-display text-sm font-medium text-foreground">{project.title}</p>
        </div>
      )}
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{opacity: 0, y: 16}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      >
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent">
          04 · Projects
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Projects
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Deployed applications, software builds, and proposed competition concepts
          documented from verified project work.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{
              duration: 0.46,
              delay: index * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="glass glass-hover group flex h-full flex-col rounded-3xl p-5 sm:p-6"
          >
            <ProjectImage project={project} />

            <div className="mt-5 flex flex-1 flex-col">
              <p className="font-mono text-xs font-medium text-accent">
                {project.classification}
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-foreground">
                {project.title}
              </h2>
              {project.subtitle && (
                <p className="mt-1 text-xs font-medium text-muted-foreground">
                  {project.subtitle}
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {project.summary}
              </p>

              <p className="mt-auto border-t border-border pt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
                {project.technologies.join(' · ')}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="btn-brand inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>View details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-border bg-secondary/50 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-border bg-secondary/50 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>GitHub Repo</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              key="project-modal-card"
              initial={{opacity: 0, scale: 0.96, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 12}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-background shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/90 text-foreground transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-secondary">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs font-medium text-accent">
                  {selectedProject.classification}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-foreground"
                >
                  {selectedProject.title}
                </h2>
                {selectedProject.subtitle && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {selectedProject.subtitle}
                  </p>
                )}

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.summary}
                </p>

                <div className="mt-6 border-t border-border pt-5">
                  <h3 className="font-display text-xs font-semibold tracking-wide text-foreground">
                    Key Details
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {selectedProject.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                  <p className="font-mono text-xs text-muted-foreground">
                    {selectedProject.technologies.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-brand inline-flex min-h-10 items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>Open Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-secondary/50 px-5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>Open GitHub Repo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
