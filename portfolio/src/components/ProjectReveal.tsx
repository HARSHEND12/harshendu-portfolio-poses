'use client';

import { motion, useInView, useReducedMotion, type TargetAndTransition } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import type { Reveal } from '@/content/site';
import { EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Four different entrances, one per project, so no two panels arrive the same way.
 * iris: a circle opens from the middle. curtain: two halves part. wipe: a sweep from the left.
 * tilt: the panel swings up from the floor.
 */
const HIDDEN: Record<Reveal, TargetAndTransition> = {
  iris: { clipPath: 'circle(0% at 50% 50%)' },
  curtain: { clipPath: 'inset(0% 50% 0% 50%)' },
  wipe: { clipPath: 'inset(0% 100% 0% 0%)' },
  tilt: { opacity: 0, rotateX: 62, y: 120, scale: 0.92 },
};
const SHOWN: Record<Reveal, TargetAndTransition> = {
  iris: { clipPath: 'circle(75% at 50% 50%)' },
  curtain: { clipPath: 'inset(0% 0% 0% 0%)' },
  wipe: { clipPath: 'inset(0% 0% 0% 0%)' },
  tilt: { opacity: 1, rotateX: 0, y: 0, scale: 1 },
};

export function ProjectReveal({
  variant,
  children,
  className,
  delay = 0,
}: {
  variant: Reveal;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  // Watch the unclipped wrapper: a fully clipped element never counts as "in view".
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.3 });
  if (reduce) return <div className={className}>{children}</div>;
  const duration = variant === 'tilt' ? 1.1 : 1.25;
  return (
    <div ref={box} className={cn(variant === 'tilt' && '[perspective:1200px]', className)}>
      <motion.div
        initial={HIDDEN[variant]}
        animate={seen ? SHOWN[variant] : HIDDEN[variant]}
        transition={{ duration, ease: EASE, delay }}
        style={{ transformOrigin: '50% 100%' }}
        className="h-full w-full"
      >
        <motion.div
          initial={{ scale: variant === 'tilt' ? 1 : 1.3 }}
          animate={{ scale: seen || variant === 'tilt' ? 1 : 1.3 }}
          transition={{ duration: duration + 0.3, ease: EASE, delay }}
          className="h-full w-full"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
