import {motion} from 'framer-motion';
import {Award, BookOpen, Calendar, GraduationCap, User} from 'lucide-react';
import {useState} from 'react';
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
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="about" className="scroll-mt-20 overflow-x-clip py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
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

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Narrative introduction card with contained profile photo & aligned focus badges */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="min-w-0 lg:col-span-5"
          >
            <TiltCard3D maxTilt={5} className="group rounded-2xl">
              <div className="glass-surface-interactive overflow-hidden rounded-2xl p-6 sm:p-8">
                {/* Centered profile image neatly contained within card boundaries */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 rounded-2xl bg-gradient-to-br from-blue-400/70 via-indigo-400/45 to-purple-500/70 p-[2px] shadow-[0_14px_34px_-12px_rgba(59,130,246,0.45)]">
                    <div className="h-full w-full overflow-hidden rounded-[14px] bg-[#090f24]">
                      {!photoFailed ? (
                        <img
                          src={PROFILE.photoUrl}
                          alt={PROFILE.photoAlt}
                          referrerPolicy="no-referrer"
                          onError={() => setPhotoFailed(true)}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 to-[#0d142c]">
                          <User className="h-10 w-10 text-blue-400/70" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {PROFILE.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-blue-300/90 max-w-xs leading-relaxed">
                    {PROFILE.role}
                  </p>
                </div>

                {/* Professional Summary */}
                <div className="mt-6 border-t border-white/[0.08] pt-6">
                  <h4 className="font-display text-sm font-semibold tracking-wide text-white">
                    Professional Summary
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {PROFILE.introduction}
                  </p>
                </div>

                {/* Neatly aligned responsive focus badges with equal spacing */}
                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                    {PROFILE.heroFloatingTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex max-w-full items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/[0.08] px-3 py-1.5 text-xs font-medium text-slate-200 leading-tight"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contained Education snapshot */}
                <dl className="mt-6 divide-y divide-white/[0.08] border-t border-white/[0.08]">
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
                  <div className="pt-3.5 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-slate-400">Duration</dt>
                      <dd className="mt-1 text-sm font-medium text-slate-100 tabular-nums">
                        {PROFILE.education.period}
                      </dd>
                    </div>
                    <div className="text-right shrink-0">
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
