import {motion} from 'framer-motion';
import {BookOpen, FileText} from 'lucide-react';
import {TiltCard3D} from '@/src/components/TiltCard3D';
import {RESEARCH_PUBLICATION} from '@/src/data/portfolioData';

export function ResearchPublication() {
  return (
    <section id="research" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col gap-3 max-w-2xl"
        >
          <p className="text-sm font-medium text-blue-300">Research Publication</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Peer-reviewed academic contribution
          </h2>
        </motion.div>

        <motion.div
          initial={{opacity: 0, y: 26, scale: 0.98}}
          whileInView={{opacity: 1, y: 0, scale: 1}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
          className="mt-10"
        >
          <TiltCard3D maxTilt={4} className="group">
            <div className="rounded-2xl bg-gradient-to-br from-blue-500/45 via-indigo-400/25 to-purple-500/45 p-[1.5px] shadow-[0_26px_64px_-24px_rgba(79,70,229,0.45)]">
              <div className="glass-surface relative overflow-hidden rounded-[15px] p-7 sm:p-10">
                {/* Subtle radial highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-500/15 blur-3xl"
                />

                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-blue-300">
                      <span className="inline-flex items-center gap-2">
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        <span>{RESEARCH_PUBLICATION.journal}</span>
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="font-mono text-purple-300 tabular-nums">
                        {RESEARCH_PUBLICATION.year}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-white text-balance sm:text-[1.75rem]">
                      &ldquo;{RESEARCH_PUBLICATION.title}&rdquo;
                    </h3>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                      {RESEARCH_PUBLICATION.note}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#070c1e]/85 p-5 lg:w-64">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-300">
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Author</p>
                        <p className="font-display text-sm font-semibold text-white">
                          {RESEARCH_PUBLICATION.author}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-white/[0.08] pt-3.5 text-xs text-slate-300">
                      <p className="text-slate-400">Published In</p>
                      <p className="mt-1 font-medium text-slate-100">
                        IJDDT · <span className="tabular-nums">{RESEARCH_PUBLICATION.year}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>
      </div>
    </section>
  );
}
