import {motion} from 'framer-motion';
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
import {SKILL_CATEGORIES, type SkillCategory} from '@/src/data/portfolioData';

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
  {id: 'all', label: 'All'},
  {id: 'programming', label: 'Programming'},
  {id: 'web-db', label: 'Web & Database'},
  {id: 'tools', label: 'Tools'},
  {id: 'areas', label: 'Focus Areas'},
];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
        >
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent">
            03 · Skills
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Technical <span className="text-gradient">Skills</span>
          </h1>
        </motion.div>

        {/* Clean segmented category filter */}
        <div
          role="tablist"
          aria-label="Filter technical skills"
          className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-secondary/50 p-1"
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
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isSelected
                    ? 'bg-brand text-white shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`mt-10 grid grid-cols-1 gap-6 ${
          visibleCategories.length === 1 ? 'max-w-2xl' : 'md:grid-cols-2'
        }`}
      >
        {visibleCategories.map((category, index) => {
          const Icon = CATEGORY_ICONS[category.id];
          return (
            <motion.article
              key={`${activeFilter}-${category.id}`}
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{
                duration: 0.42,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass glass-hover rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-foreground">
                      {category.title}
                    </h2>
                    <p className="text-xs text-muted-foreground">{category.subtitle}</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {category.items.length} {category.items.length === 1 ? 'skill' : 'skills'}
                </span>
              </div>

              <ul className="mt-6 divide-y divide-border">
                {category.items.map((item) => {
                  const ItemIcon = SKILL_ICON_MAP[item.name] || Code2;
                  return (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3">
                        <ItemIcon
                          className="h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-foreground">
                          {item.name}
                        </span>
                      </div>
                      {item.detail && (
                        <span className="font-mono text-xs text-muted-foreground">
                          {item.detail}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
