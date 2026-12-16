import {AnimatePresence, motion} from 'framer-motion';
import {useEffect} from 'react';
import {PROFILE} from '@/src/data/portfolioData';

interface LoadingScreenProps {
  visible: boolean;
  onFinish: () => void;
}

export function LoadingScreen({visible, onFinish}: LoadingScreenProps) {
  useEffect(() => {
    if (!visible) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const delay = prefersReducedMotion ? 120 : 950;
    const timer = window.setTimeout(onFinish, delay);
    return () => window.clearTimeout(timer);
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="portfolio-loader"
          initial={{opacity: 1}}
          exit={{opacity: 0, transition: {duration: 0.45, ease: [0.16, 1, 0.3, 1]}}}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816] px-6"
        >
          <div className="relative flex flex-col items-center">
            {/* Orbital animated emblem */}
            <div className="relative flex h-24 w-24 items-center justify-center">
              <motion.div
                animate={{rotate: 360}}
                transition={{repeat: Infinity, duration: 3.2, ease: 'linear'}}
                className="absolute inset-0 rounded-full border border-blue-400/30 border-t-blue-400"
              />
              <motion.div
                animate={{rotate: -360}}
                transition={{repeat: Infinity, duration: 4.5, ease: 'linear'}}
                className="absolute inset-2 rounded-full border border-purple-400/25 border-b-purple-400"
              />
              <span className="font-display text-xl font-bold tracking-wider gradient-accent-text">
                MK
              </span>
            </div>

            <motion.p
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.4, delay: 0.1}}
              className="mt-6 font-display text-lg font-semibold tracking-wide text-white"
            >
              {PROFILE.name}
            </motion.p>
            <motion.p
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.4, delay: 0.2}}
              className="mt-1 text-xs tracking-wider text-slate-400"
            >
              Interactive Digital Portfolio
            </motion.p>

            {/* Progress bar */}
            <div className="mt-6 h-0.5 w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{scaleX: 0}}
                animate={{scaleX: 1}}
                transition={{duration: 0.85, ease: [0.16, 1, 0.3, 1]}}
                className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500"
              />
            </div>

            <button
              type="button"
              onClick={onFinish}
              className="mt-6 text-xs font-medium text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded px-2 py-1"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
