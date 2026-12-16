import {AnimatePresence, motion} from 'framer-motion';
import {Download, X} from 'lucide-react';
import {useEffect} from 'react';
import {
  CERTIFICATIONS,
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
          transition={{duration: 0.2}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#03050c]/85 p-4"
        >
          <motion.div
            key="resume-modal-card"
            initial={{opacity: 0, scale: 0.95, y: 16}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.95, y: 16}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            onClick={(event) => event.stopPropagation()}
            className="glass-surface relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[#0a1022] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <h2 id="resume-modal-title" className="font-display text-2xl font-bold text-white">
                  {PROFILE.name}
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  {PROFILE.role} · {PROFILE.email}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white gradient-accent-button whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-6 text-sm text-slate-300">
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-blue-300">Profile</h3>
                <p className="mt-2 leading-relaxed">{PROFILE.introduction}</p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-blue-300">Education</h3>
                <p className="mt-2 font-medium text-white">
                  {PROFILE.education.degree} ({PROFILE.education.period})
                </p>
                <p className="text-slate-300">
                  {PROFILE.education.institution} · CGPA: {PROFILE.education.cgpa} (
                  {PROFILE.education.cgpaNote})
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-blue-300">
                  Technical Skills
                </h3>
                <div className="mt-2 space-y-1.5">
                  {SKILL_CATEGORIES.map((category) => (
                    <p key={category.id}>
                      <span className="font-medium text-white">{category.title}: </span>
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
                <h3 className="text-xs font-semibold tracking-wide text-blue-300">Projects</h3>
                <div className="mt-2 space-y-3">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <p className="font-medium text-white">
                        {project.title}
                        {project.subtitle ? ` — ${project.subtitle}` : ''}{' '}
                        <span className="text-xs font-normal text-slate-400">
                          ({project.classification})
                        </span>
                      </p>
                      <p className="mt-0.5 text-slate-300">{project.summary}</p>
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-block text-xs text-blue-300 hover:underline"
                        >
                          {project.liveDemoUrl}
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-block text-xs text-blue-300 hover:underline"
                        >
                          {project.githubUrl}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-blue-300">
                  Research Publication
                </h3>
                <p className="mt-2 font-medium text-white">{RESEARCH_PUBLICATION.title}</p>
                <p className="text-slate-300">
                  {RESEARCH_PUBLICATION.journal}, {RESEARCH_PUBLICATION.year}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-blue-300">
                  Certifications
                </h3>
                <ul className="mt-2 space-y-1">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id}>
                      {cert.issuerOrProgram} — {cert.title}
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
