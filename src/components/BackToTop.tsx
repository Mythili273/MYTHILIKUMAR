import {AnimatePresence, motion} from 'framer-motion';
import {ArrowUp} from 'lucide-react';
import {useEffect, useState} from 'react';
import {scrollToTopInstant} from '@/src/utils/navigation';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          type="button"
          onClick={scrollToTopInstant}
          aria-label="Back to top"
          initial={{opacity: 0, scale: 0.85, y: 12}}
          animate={{opacity: 1, scale: 1, y: 0}}
          exit={{opacity: 0, scale: 0.85, y: 12}}
          transition={{duration: 0.18}}
          className="no-print fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-accent shadow-lg backdrop-blur-md transition-colors hover:border-accent/50 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
