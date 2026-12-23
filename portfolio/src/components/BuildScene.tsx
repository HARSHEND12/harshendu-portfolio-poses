'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FloatingIcons } from './FloatingIcons';

/** Scroll dives from the floating cursor into a lime scene. */
export function BuildScene() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const clip = useTransform(p, [0.12, 0.5], ['circle(0% at 50% 62%)', 'circle(130% at 50% 62%)']);
  const seed = useTransform(p, [0, 0.2], [1, 0]);
  const rise = useTransform(p, [0.45, 0.75], ['110%', '0%']);
  const title = 'font-display text-[clamp(2.6rem,8vw,8rem)] font-extrabold uppercase leading-none tracking-tight';

  return (
    <section ref={ref} data-avatar="right" aria-labelledby="build-title" className={reduce ? 'relative' : 'relative h-[280vh]'}>
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden bg-paper">
        <p className={`${title} text-ink`}>I build ✹</p>
        <motion.div style={{ scale: seed, opacity: seed }} className="absolute left-1/2 top-[62%] h-28 w-28 -translate-x-1/2">
          <FloatingIcons items={[{ name: 'cursor', className: 'inset-0 h-full w-full' }]} />
        </motion.div>
        <motion.div style={{ clipPath: reduce ? 'none' : clip }} className="absolute inset-0 flex flex-col items-center justify-center bg-plum text-paper md:pr-[18vw]">
          <h2 id="build-title" className="max-w-[14ch] text-center font-display text-[clamp(2.4rem,6vw,6rem)] font-extrabold uppercase leading-none opacity-40">I build what I imagine,</h2>
          <div className="overflow-hidden">
            <motion.p style={{ y: reduce ? 0 : rise }} className="font-display text-[clamp(5rem,17vw,15rem)] font-extrabold leading-[1.05]">Ship it.</motion.p>
          </div>
          <div className="absolute inset-0 brightness-[0.22]">
            <FloatingIcons items={[
              { name: 'star', className: 'left-[12%] top-[10%] w-20 md:w-32' },
              { name: 'bolt', className: 'bottom-[8%] left-[20%] w-16 md:w-24', delay: 2 },
              { name: 'code', className: 'bottom-[10%] right-[14%] w-24 md:w-40', delay: 4 },
            ]} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
