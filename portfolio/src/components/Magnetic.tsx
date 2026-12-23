'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { useFinePointer } from '@/lib/motion';

/** Pulls its child gently toward the cursor. Only active with a real mouse and when motion is allowed. */
export function Magnetic({ children, strength = 0.3, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 16, mass: 0.5 });
  const y = useSpring(my, { stiffness: 220, damping: 16, mass: 0.5 });
  const active = fine && !reduce;

  return (
    <span
      ref={ref}
      className={`inline-block ${className ?? ''}`}
      onPointerMove={(e) => {
        if (!active || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - (r.left + r.width / 2)) * strength);
        my.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.span style={active ? { x, y } : undefined} className="inline-block">
        {children}
      </motion.span>
    </span>
  );
}
