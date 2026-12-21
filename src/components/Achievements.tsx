import {AnimatePresence, motion} from 'framer-motion';
import {BookOpen, GraduationCap, Lightbulb, Trophy, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  ACHIEVEMENTS,
  RESEARCH_PUBLICATION,
  type AchievementItem,
} from '@/src/data/portfolioData';

const ACHIEVEMENT_ICONS: Record<string, typeof Trophy> = {
  cgpa: GraduationCap,
  research: BookOpen,
  'sih-2026': Lightbulb,
  challenges: Trophy,
};

export function Achievements() {
  const [selectedItem, setSelectedItem] = useState<AchievementItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="achievements" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{opacity: 0, y: 16}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      >
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent">
          05 · Achievements
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Achievements
        </h1>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {ACHIEVEMENTS.map((item, idx) => {
          const Icon = ACHIEVEMENT_ICONS[item.id] || Trophy;
          return (
            <motion.article
              key={item.id}
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{
                duration: 0.46,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass glass-hover rounded-3xl p-6 sm:p-7"
            >
              {item.imageUrl && (
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="mb-5 block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt || item.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              )}

              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-5 font-mono text-xs text-accent">{item.context}</p>
              <h2 className="mt-1.5 font-display text-lg font-bold text-foreground">
                {item.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </motion.article>
          );
        })}
      </div>

      {/* Featured research publication panel */}
      <motion.div
        initial={{opacity: 0, y: 18}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.48, delay: 0.24, ease: [0.16, 1, 0.3, 1]}}
        className="glass mt-8 rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted-foreground tabular-nums">
          <span className="font-semibold text-accent">Research Publication</span>
          <span aria-hidden="true">·</span>
          <span>{RESEARCH_PUBLICATION.year}</span>
          <span aria-hidden="true">·</span>
          <span>IJDDT</span>
        </div>
        <h2 className="mt-3 font-display text-xl font-bold text-foreground text-balance sm:text-2xl">
          {RESEARCH_PUBLICATION.title}
        </h2>
        <p className="mt-2 text-sm font-medium text-foreground/85">
          {RESEARCH_PUBLICATION.journal} · Author: {RESEARCH_PUBLICATION.author}
        </p>
        <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-muted-foreground">
          {RESEARCH_PUBLICATION.note}
        </p>
      </motion.div>

      <AnimatePresence>
        {selectedItem && selectedItem.imageUrl && (
          <motion.div
            key="achievement-modal"
            role="dialog"
            aria-modal="true"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{opacity: 0, scale: 0.96}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0, scale: 0.96}}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-background p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
              <h2 className="pr-10 font-display text-xl font-bold text-foreground">
                {selectedItem.title}
              </h2>
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.imageAlt || selectedItem.title}
                referrerPolicy="no-referrer"
                className="mt-4 h-auto w-full rounded-2xl border border-border object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
