import {AnimatePresence, motion} from 'framer-motion';
import {
  BarChart3,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Terminal,
  Wrench,
} from 'lucide-react';
import {useState} from 'react';
import {TiltCard3D} from '@/src/components/TiltCard3D';
import {
  ALL_SKILLS,
  SKILL_CATEGORIES,
  type SkillCategory,
} from '@/src/data/portfolioData';

type FilterId = 'all' | SkillCategory['id'];

const CATEGORY_ICONS: Record<SkillCategory['id'], typeof Code2> = {
  programming: Code2,
  'web-db': Database,
  tools: Wrench,
  areas: BarChart3,
};

const SKILL_ICON_MAP: Record<string, typeof Code2> = {
  Python: Terminal,
  Java: Cpu,
  JavaScript: FileCode2,
  HTML: Globe,
  CSS: Globe,
  SQL: Database,
  MySQL: Database,
  'Power BI': BarChart3,
  Git: GitBranch,
  GitHub: Github,
  'Web Development': Globe,
  'Data Visualization': BarChart3,
};

const FILTER_OPTIONS: {id: FilterId; label: string}[] = [
  {id: 'all', label: 'All Categories'},
  {id: 'programming', label: 'Programming'},
  {id: 'web-db', label: 'Web & Database'},
  {id: 'tools', label: 'Tools & Platforms'},
  {id: 'areas', label: 'Focus Areas'},
];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const visibleBubbles =
    activeFilter === 'all'
      ? ALL_SKILLS
      : ALL_SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-sm font-medium text-blue-300">Technical Skills</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Floating stack &amp; interactive capabilities
            </h2>
          </div>

          {/* Interactive category selector */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.1] bg-[#0a1026]/85 p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600/90 to-purple-600/90 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Floating Skill Bubbles */}
        <motion.div
          layout
          className="mt-10 flex flex-wrap items-center justify-center gap-3.5 rounded-2xl border border-white/[0.07] bg-[#080e24]/55 p-6 sm:p-8"
        >
          <AnimatePresence mode="popLayout">
            {visibleBubbles.map((skill, idx) => {
              const SkillIcon = SKILL_ICON_MAP[skill.name] || Code2;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{opacity: 0, scale: 0.85, y: 12}}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, idx % 2 === 0 ? -6 : -4, 0],
                  }}
                  exit={{opacity: 0, scale: 0.85}}
                  transition={{
                    opacity: {duration: 0.28, delay: idx * 0.03},
                    scale: {duration: 0.28, delay: idx * 0.03},
                    y: {
                      repeat: Infinity,
                      duration: 4.5 + (idx % 4) * 0.55,
                      ease: 'easeInOut',
                      delay: idx * 0.15,
                    },
                  }}
                  whileHover={{scale: 1.07, y: -6}}
                  className="glass-surface-interactive flex items-center gap-2.5 rounded-2xl px-4 py-3 cursor-default"
                >
                  <SkillIcon className="h-4 w-4 text-blue-300 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium text-white whitespace-nowrap">
                    {skill.name}
                  </span>
                  {skill.detail && (
                    <span className="text-xs text-purple-300/90 whitespace-nowrap">
                      · {skill.detail}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Animated Category Cards */}
        <div
          className={`mt-8 grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <motion.div
                key={`${activeFilter}-${category.id}`}
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard3D maxTilt={6} className="group h-full">
                  <div className="glass-surface-interactive h-full rounded-2xl p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-300 transition-transform duration-200 group-hover:scale-110">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-white">
                            {category.title}
                          </h3>
                          <p className="text-xs text-slate-400">{category.subtitle}</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {category.items.length}{' '}
                        {category.items.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>

                    <ul className="mt-6 divide-y divide-white/[0.07]">
                      {category.items.map((item) => {
                        const ItemIcon = SKILL_ICON_MAP[item.name] || Code2;
                        return (
                          <li
                            key={item.name}
                            className="group/row flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                          >
                            <div className="flex items-center gap-3 transition-transform duration-150 group-hover/row:translate-x-1">
                              <ItemIcon
                                className="h-4 w-4 text-purple-300/85 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-sm font-medium text-slate-100">
                                {item.name}
                              </span>
                            </div>
                            {item.detail ? (
                              <span className="text-xs text-slate-400">{item.detail}</span>
                            ) : (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-8 origin-right rounded-full bg-gradient-to-r from-blue-500/50 to-purple-500/50 transition-transform duration-200 group-hover/row:scale-x-125"
                              />
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
