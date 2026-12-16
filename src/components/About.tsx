import {motion} from 'framer-motion';
import {Award, BookOpen, Calendar, GraduationCap} from 'lucide-react';
import {TiltCard3D} from '@/src/components/TiltCard3D';
import {PROFILE, RESEARCH_PUBLICATION} from '@/src/data/portfolioData';

const TIMELINE_ITEMS = [
  {
    id: 'degree-start',
    period: PROFILE.education.period,
    title: PROFILE.education.degree,
    subtitle: PROFILE.education.institution,
    detail:
      'Core undergraduate engineering curriculum in computer science, algorithms, software development, and database systems.',
    icon: GraduationCap,
  },
  {
    id: 'cgpa-milestone',
    period: 'Up to 4th Semester',
    title: `Academic Standing — CGPA ${PROFILE.education.cgpa}`,
    subtitle: PROFILE.education.institution,
    detail: `Consistent academic performance across core computer science coursework (${PROFILE.education.cgpaNote}).`,
    icon: Award,
  },
  {
    id: 'research-2026',
    period: RESEARCH_PUBLICATION.year,
    title: 'Research Publication — IJDDT',
    subtitle: RESEARCH_PUBLICATION.journal,
    detail: RESEARCH_PUBLICATION.title,
    icon: BookOpen,
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col gap-3 max-w-2xl"
        >
          <p className="text-sm font-medium text-blue-300">About Me &amp; Education</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Engineering foundations &amp; academic timeline
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative introduction card */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <TiltCard3D maxTilt={6} className="group">
              <div className="glass-surface-interactive rounded-2xl p-7 sm:p-8">
                <h3 className="font-display text-xl font-semibold text-white">
                  Professional Summary
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {PROFILE.introduction}
                </p>

                <dl className="mt-7 divide-y divide-white/[0.08] border-t border-white/[0.08]">
                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-slate-400">Degree</dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      {PROFILE.education.degree}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-slate-400">Institution</dt>
                    <dd className="mt-1 text-sm font-medium text-slate-100">
                      {PROFILE.education.institution}
                    </dd>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <dt className="text-xs font-medium text-slate-400">Duration</dt>
                      <dd className="mt-1 text-sm font-medium text-slate-100 tabular-nums">
                        {PROFILE.education.period}
                      </dd>
                    </div>
                    <div className="text-right">
                      <dt className="text-xs font-medium text-slate-400">CGPA</dt>
                      <dd className="mt-1 font-mono text-base font-semibold text-blue-300 tabular-nums">
                        {PROFILE.education.cgpa}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </TiltCard3D>
          </motion.div>

          {/* Animated Education & Milestone Timeline */}
          <div id="education" className="scroll-mt-24 lg:col-span-7 relative pl-8 sm:pl-10">
            {/* Animated vertical spine */}
            <motion.div
              aria-hidden="true"
              initial={{scaleY: 0}}
              whileInView={{scaleY: 1}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
              className="absolute top-3 bottom-3 left-3 sm:left-4 w-0.5 origin-top bg-gradient-to-b from-blue-400 via-indigo-400 to-purple-500/40"
            />

            <div className="space-y-6">
              {TIMELINE_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    initial={{opacity: 0, x: 24}}
                    whileInView={{opacity: 1, x: 0}}
                    viewport={{once: true, amount: 0.25}}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    {/* Timeline node */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-[27px] sm:-left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-blue-300/80 bg-[#050816] shadow-[0_0_16px_rgba(96,165,250,0.75)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    </div>

                    <div className="group glass-surface-interactive rounded-2xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 text-xs font-medium text-blue-300 tabular-nums">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{item.period}</span>
                        </div>
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-purple-300 transition-transform duration-200 group-hover:scale-110">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-400">
                        {item.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
