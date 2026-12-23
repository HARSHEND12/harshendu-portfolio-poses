'use client';

import { useReducedMotion } from 'motion/react';

export function BackToTop({ label }: { label: string }) {
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      className="link-sweep font-display text-lg font-semibold"
      onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
    >
      {label}
    </button>
  );
}
