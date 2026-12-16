import {motion, useMotionValue, useSpring} from 'framer-motion';
import {useEffect, useState} from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, {stiffness: 260, damping: 26, mass: 0.4});
  const ringY = useSpring(mouseY, {stiffness: 260, damping: 26, mass: 0.4});

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !finePointer) return;

    setEnabled(true);

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [role="button"], [role="tab"]');
      setHoveringInteractive(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, {passive: true});
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Outer spring-damped halo ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        animate={{
          scale: hoveringInteractive ? 1.55 : 1,
          borderColor: hoveringInteractive
            ? 'rgba(192, 132, 252, 0.7)'
            : 'rgba(96, 165, 250, 0.45)',
        }}
        transition={{duration: 0.18}}
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-8 w-8 rounded-full border bg-blue-500/[0.04] md:block"
      />
      {/* Inner crisp focal point */}
      <motion.div
        aria-hidden="true"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        animate={{scale: hoveringInteractive ? 0.65 : 1}}
        transition={{duration: 0.12}}
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-1.5 w-1.5 rounded-full bg-blue-300 md:block"
      />
    </>
  );
}
