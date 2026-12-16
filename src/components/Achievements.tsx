import {motion} from 'framer-motion';
import {Trophy} from 'lucide-react';
import {TiltCard3D} from '@/src/components/TiltCard3D';
import {ACHIEVEMENTS} from '@/src/data/portfolioData';

export function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col gap-3 max-w-2xl"
        >
          <p className="text-sm font-medium text-blue-300">Achievements</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Verified academic &amp; technical milestones
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{opacity: 0, y: 22}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <TiltCard3D maxTilt={6} className="group h-full">
                <div className="glass-surface-interactive h-full rounded-2xl p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-300 transition-transform duration-200 group-hover:scale-110">
                      <Trophy className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-purple-300">{item.context}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
