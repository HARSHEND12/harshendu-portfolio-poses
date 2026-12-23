'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { site } from '@/content/site';
import { FloatingIcons } from './FloatingIcons';

const ASSETS = ['/avatar/wave.webp', '/avatar/present.webp', '/avatar/think.webp', '/avatar/open.webp'];

/** Counts up while the avatar images and fonts load, then opens like the lime scroll scene. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [show, setShow] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    let loaded = 0;
    const total = ASSETS.length + 1;
    const tick = () => void loaded++;
    ASSETS.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = tick;
      img.src = src;
    });
    document.fonts.ready.then(tick);
    document.documentElement.style.overflow = 'hidden';
    const start = performance.now();
    let frame = 0;
    const run = (now: number) => {
      const t = now - start;
      // At least 1.8s so the effect can be seen; give up waiting after 6s.
      const real = t > 6000 ? 1 : loaded / total;
      const next = Math.floor(Math.min(real, t / 1800) * 100);
      setPct(next);
      if (next < 100) frame = requestAnimationFrame(run);
      else window.setTimeout(() => setShow(false), 250);
    };
    frame = requestAnimationFrame(run);
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.style.overflow = '';
    };
  }, []);

  const done = () => {
    document.documentElement.style.overflow = '';
    onDone();
  };

  return (
    <AnimatePresence onExitComplete={done}>
      {show && (
        <motion.div
          className="preloader fixed inset-0 z-[100] overflow-hidden bg-paper"
          role="status"
          aria-label="Loading"
          initial={{ clipPath: 'circle(150% at 50% 50%)' }}
          exit={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at 50% 50%)' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <FloatingIcons
            items={[
              { name: 'code', className: 'left-[10%] top-[14%] w-20 md:w-32' },
              { name: 'star', className: 'right-[14%] top-[20%] w-14 md:w-24', delay: 2 },
              { name: 'cursor', className: 'right-[22%] bottom-[24%] w-10 md:w-16', delay: 3 },
              { name: 'bolt', className: 'left-[18%] bottom-[22%] w-10 md:w-16', delay: 4 },
            ]}
          />
          <div className="relative flex h-full flex-col items-center justify-center px-5">
            {/* The name fills with lime from left to right as loading progresses. */}
            <p className="relative whitespace-nowrap font-display text-[clamp(3rem,12vw,10rem)] font-extrabold uppercase leading-none tracking-tight text-ink/15">
              {site.firstName}
              <span aria-hidden="true" className="absolute inset-0 text-plum" style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}>
                {site.firstName}
              </span>
            </p>
            <div className="mt-8 h-1.5 w-[min(70vw,28rem)] overflow-hidden rounded-full bg-ink/10">
              <div className="h-full origin-left bg-plum" style={{ transform: `scaleX(${pct / 100})` }} />
            </div>
            <p className="mt-4 font-display text-2xl font-bold tabular-nums text-ink">{pct}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
