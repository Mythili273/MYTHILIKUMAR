import {motion, useMotionTemplate, useMotionValue, useSpring} from 'framer-motion';
import {type MouseEvent, type ReactNode} from 'react';

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
}

export function TiltCard3D({
  children,
  className = '',
  maxTilt = 7,
  onClick,
}: TiltCard3DProps) {
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glowXRaw = useMotionValue(50);
  const glowYRaw = useMotionValue(50);

  const rotateX = useSpring(rotateXRaw, {stiffness: 240, damping: 24});
  const rotateY = useSpring(rotateYRaw, {stiffness: 240, damping: 24});

  const sheen = useMotionTemplate`radial-gradient(280px circle at ${glowXRaw}% ${glowYRaw}%, rgba(96, 165, 250, 0.16), rgba(168, 85, 247, 0.06) 45%, transparent 80%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateXRaw.set((0.5 - py) * maxTilt * 2);
    rotateYRaw.set((px - 0.5) * maxTilt * 2);
    glowXRaw.set(px * 100);
    glowYRaw.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    glowXRaw.set(50);
    glowYRaw.set(50);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{y: -5}}
      transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
      className={`relative will-change-transform ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{background: sheen}}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  );
}
