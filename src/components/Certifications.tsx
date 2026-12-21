import {AnimatePresence, motion} from 'framer-motion';
import {Award, Eye, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {CERTIFICATIONS, type CertificationItem} from '@/src/data/portfolioData';

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{opacity: 0, y: 16}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      >
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent">
          07 · Certifications
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Certifications
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Verified programs, competitions, and job simulations completed. Upload certificate
          scans in <span className="font-mono text-xs text-accent">src/data/portfolioData.ts</span>{' '}
          to display them here.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {CERTIFICATIONS.map((cert, index) => (
          <motion.article
            key={cert.id}
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{
              duration: 0.46,
              delay: index * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="glass glass-hover flex h-full flex-col rounded-3xl p-6 sm:p-7"
          >
            {cert.imageUrl && (
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Preview ${cert.title} certificate`}
                className="group mb-5 block w-full overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src={cert.imageUrl}
                  alt={cert.imageAlt || `${cert.title} certificate`}
                  referrerPolicy="no-referrer"
                  className="mx-auto aspect-[3/4] max-h-64 w-auto rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            )}

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-accent">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground tabular-nums">
                  <span className="text-accent">{cert.category}</span>
                  {(cert.completionDate || cert.yearOrEdition) && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{cert.completionDate || cert.yearOrEdition}</span>
                    </>
                  )}
                </div>

                <h2 className="mt-2 font-display text-lg font-bold text-foreground">
                  {cert.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-muted-foreground">
                  {cert.issuerOrProgram}
                </p>

                {cert.skillsLearned && cert.skillsLearned.length > 0 && (
                  <p className="mt-3 font-mono text-xs text-muted-foreground">
                    {cert.skillsLearned.join(' · ')}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-auto pt-5">
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Certificate</span>
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Large certificate preview modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            key="cert-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              key="cert-modal-card"
              initial={{opacity: 0, scale: 0.96, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 12}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-background p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/70 text-foreground transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs text-accent tabular-nums">
                {selectedCert.category}
                {selectedCert.completionDate || selectedCert.yearOrEdition
                  ? ` · ${selectedCert.completionDate || selectedCert.yearOrEdition}`
                  : ''}
              </p>
              <h2
                id="cert-modal-title"
                className="mt-2 pr-10 font-display text-2xl font-bold text-foreground"
              >
                {selectedCert.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                Issued by {selectedCert.issuerOrProgram}
              </p>

              {selectedCert.imageUrl ? (
                <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-secondary">
                  <img
                    src={selectedCert.imageUrl}
                    alt={selectedCert.imageAlt || `${selectedCert.title} certificate`}
                    referrerPolicy="no-referrer"
                    className="h-auto w-full object-contain"
                  />
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-border bg-secondary/40 p-8 text-center">
                  <Award className="mx-auto h-10 w-10 text-accent" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-foreground">
                    Certificate image not uploaded yet
                  </p>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Upload the certificate scan and set <span className="font-mono text-accent">imageUrl</span>{' '}
                    for this entry in <span className="font-mono text-accent">src/data/portfolioData.ts</span>.
                  </p>
                </div>
              )}

              {selectedCert.skillsLearned && selectedCert.skillsLearned.length > 0 && (
                <p className="mt-5 font-mono text-xs text-muted-foreground">
                  Skills: {selectedCert.skillsLearned.join(' · ')}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
