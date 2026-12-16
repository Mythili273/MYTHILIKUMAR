import {motion} from 'framer-motion';
import {Award, ShieldCheck} from 'lucide-react';
import {TiltCard3D} from '@/src/components/TiltCard3D';
import {CERTIFICATIONS} from '@/src/data/portfolioData';

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col gap-3 max-w-2xl"
        >
          <p className="text-sm font-medium text-blue-300">Certifications</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Floating certificate credentials
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{opacity: 0, y: 24, scale: 0.97}}
              whileInView={{opacity: 1, y: 0, scale: 1}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <motion.div
                animate={{y: [0, index % 2 === 0 ? -6 : -4, 0]}}
                transition={{
                  repeat: Infinity,
                  duration: 5.5 + index * 0.4,
                  ease: 'easeInOut',
                  delay: index * 0.25,
                }}
              >
                <TiltCard3D maxTilt={7} className="group">
                  <div className="glass-surface-interactive rounded-2xl p-6 sm:p-7">
                    {/* Certificate top seal bar */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-gradient-to-br from-blue-500/20 to-purple-500/25 text-purple-300 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3">
                          <Award className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold tracking-wide text-blue-300">
                            {cert.issuerOrProgram}
                          </p>
                          <p className="text-xs text-slate-400">{cert.category}</p>
                        </div>
                      </div>

                      {cert.yearOrEdition && (
                        <span className="font-mono text-xs text-slate-300 tabular-nums">
                          {cert.yearOrEdition}
                        </span>
                      )}
                    </div>

                    {/* Certificate title */}
                    <div className="mt-6 border-t border-white/[0.08] pt-5 flex items-center justify-between gap-4">
                      <h3 className="font-display text-lg font-semibold text-white transition-colors duration-150 group-hover:text-blue-200">
                        {cert.title}
                      </h3>
                      <ShieldCheck
                        className="h-5 w-5 shrink-0 text-blue-400/70"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
