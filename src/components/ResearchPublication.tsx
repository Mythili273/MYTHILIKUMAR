import {motion} from 'framer-motion';
import {BookOpen} from 'lucide-react';
import {RESEARCH_PUBLICATION} from '@/src/data/portfolioData';

export function ResearchPublication() {
  return (
    <section id="research" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{opacity: 0, y: 16}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      >
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent">
          Research · {RESEARCH_PUBLICATION.year}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Research <span className="text-gradient">Publication</span>
        </h1>
      </motion.div>

      <motion.article
        initial={{opacity: 0, y: 18}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.48, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
        className="glass mt-10 rounded-3xl p-7 sm:p-10"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white shadow-md">
          <BookOpen className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="mt-6 font-mono text-xs text-accent tabular-nums">
          {RESEARCH_PUBLICATION.journal} · {RESEARCH_PUBLICATION.year}
        </p>
        <h2 className="mt-2 max-w-3xl font-display text-2xl font-bold text-foreground text-balance sm:text-3xl">
          {RESEARCH_PUBLICATION.title}
        </h2>

        <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-muted-foreground">
          {RESEARCH_PUBLICATION.note}
        </p>

        <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3 text-sm">
          <div>
            <dt className="font-mono text-xs text-muted-foreground">Author</dt>
            <dd className="mt-1 font-semibold text-foreground">{RESEARCH_PUBLICATION.author}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-muted-foreground">Journal</dt>
            <dd className="mt-1 font-semibold text-foreground">IJDDT</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-muted-foreground">Year</dt>
            <dd className="mt-1 font-mono font-semibold text-accent tabular-nums">
              {RESEARCH_PUBLICATION.year}
            </dd>
          </div>
        </dl>
      </motion.article>
    </section>
  );
}
