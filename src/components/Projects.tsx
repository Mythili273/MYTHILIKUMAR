import {AnimatePresence, motion} from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {TiltCard3D} from '@/src/components/TiltCard3D';
import {PROJECTS, type ProjectItem} from '@/src/data/portfolioData';

function ProjectImage({project}: {project: ProjectItem}) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      animate={{y: [0, -4, 0]}}
      transition={{repeat: Infinity, duration: 5.5, ease: 'easeInOut'}}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070b1a] shadow-lg"
    >
      {!failed ? (
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-blue-950/60 via-[#0a1024] to-purple-950/60 p-6 text-center">
          <Layers className="h-8 w-8 text-blue-300/75" aria-hidden="true" />
          <p className="font-display text-sm font-medium text-slate-200">{project.title}</p>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d1d]/80 via-transparent to-transparent"
      />
    </motion.div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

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
    <section id="projects" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col gap-3 max-w-2xl"
        >
          <p className="text-sm font-medium text-blue-300">Projects</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            3D project showcase &amp; concepts
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Deployed applications, software builds, and proposed competition concepts
            documented strictly from verified project work.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, index) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{opacity: 0, y: 28, scale: 0.97}}
                whileInView={{opacity: 1, y: 0, scale: 1}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard3D maxTilt={7} className="group h-full">
                  {/* Subtle animated gradient border wrap */}
                  <div className="h-full rounded-2xl bg-gradient-to-br from-blue-500/25 via-white/[0.08] to-purple-500/25 p-[1px] transition-all duration-300 group-hover:from-blue-400/60 group-hover:via-indigo-400/35 group-hover:to-purple-400/60">
                    <div className="glass-surface flex h-full flex-col rounded-[15px] p-5 sm:p-6">
                      <ProjectImage project={project} />

                      <div className="mt-5 flex flex-1 flex-col">
                        <div className="flex items-center gap-2 text-xs font-medium">
                          {project.isConcept ? (
                            <Compass className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                          )}
                          <span
                            className={
                              project.isConcept ? 'text-purple-300' : 'text-blue-300'
                            }
                          >
                            {project.classification}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-semibold text-white">
                          {project.title}
                        </h3>
                        {project.subtitle && (
                          <p className="mt-1 text-xs font-medium text-slate-400">
                            {project.subtitle}
                          </p>
                        )}

                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          {project.summary}
                        </p>

                        {/* Expandable inline details */}
                        <div className="mt-4">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedId(isExpanded ? null : project.id)
                            }
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-300 transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                          >
                            <span>{isExpanded ? 'Hide Highlights' : 'Expand Highlights'}</span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.ul
                                initial={{opacity: 0, height: 0}}
                                animate={{opacity: 1, height: 'auto'}}
                                exit={{opacity: 0, height: 0}}
                                transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
                                className="overflow-hidden mt-3 space-y-1.5 border-t border-white/[0.07] pt-3"
                              >
                                {project.highlights.map((highlight) => (
                                  <li
                                    key={highlight}
                                    className="flex items-start gap-2 text-xs text-slate-300"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400"
                                    />
                                    <span>{highlight}</span>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </div>

                        <p className="mt-auto border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-slate-400">
                          {project.technologies.join(' · ')}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="group/btn inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white gradient-accent-button whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                          >
                            <span>View Project</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>

                          {project.liveDemoUrl && (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-400/40 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                            </a>
                          )}

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-400/40 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                            >
                              <span>GitHub Repo</span>
                              <ExternalLink className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project detail modal */}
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
            transition={{duration: 0.2}}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#03050c]/85 p-4"
          >
            <motion.div
              key="project-modal-card"
              initial={{opacity: 0, scale: 0.95, y: 16}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.95, y: 16}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              onClick={(event) => event.stopPropagation()}
              className="glass-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#0a1022] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#060914]/90 text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#060914]">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <p
                  className={`text-xs font-medium ${
                    selectedProject.isConcept ? 'text-purple-300' : 'text-blue-300'
                  }`}
                >
                  {selectedProject.classification}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
                {selectedProject.subtitle && (
                  <p className="mt-1 text-sm text-slate-400">{selectedProject.subtitle}</p>
                )}

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {selectedProject.summary}
                </p>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-200">
                    Key Details
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <p className="text-xs text-slate-400">
                    {selectedProject.technologies.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white gradient-accent-button whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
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
                        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-blue-400/40 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <span>Open GitHub Repo</span>
                        <ExternalLink className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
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
