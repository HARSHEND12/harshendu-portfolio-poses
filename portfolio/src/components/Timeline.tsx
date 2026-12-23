'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';
import type { TimelineItem } from '@/content/site';
import { t } from '@/lib/utils';

/** A real sequence (dates in order), so a line that draws itself as you scroll is meaningful here. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <ol ref={ref} className="relative ml-3 space-y-12 border-l-2 border-current/20 pl-8 md:ml-6 md:space-y-16 md:pl-12">
      <motion.span
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : draw, transformOrigin: 'top' }}
        className="absolute -left-[2px] top-0 h-full w-[2px] bg-plum"
      />
      {items.map((item, i) => (
        <li key={i} className="relative">
          <span aria-hidden="true" className="absolute -left-[2.62rem] top-2 h-4 w-4 rounded-full bg-plum ring-4 ring-paper md:-left-[3.62rem]" />
          <p className="font-display text-base font-semibold text-plum">{t(item.when)}</p>
          <h3 className="mt-1 font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-tight">{t(item.title)}</h3>
          <p className="font-display text-lg font-medium opacity-80">{t(item.place)}</p>
          <p className="mt-2 max-w-[60ch]">{t(item.note)}</p>
        </li>
      ))}
    </ol>
  );
}
