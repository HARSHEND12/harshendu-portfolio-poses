'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import { useIntro } from './intro-context';

const STORAGE_KEY = 'hg-intro';

/**
 * Short first-visit greeting. The avatar (drawn by AvatarStage, above this layer) bounces in,
 * the words arrive, then the plum cover lifts. It plays once per browser session and is
 * skipped entirely when the visitor prefers reduced motion.
 */
export function Intro() {
  const { setState } = useIntro();
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const timers = useRef<number[]>([]);
  const finished = useRef(false);
  const skipRef = useRef<HTMLButtonElement>(null);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    timers.current.forEach(window.clearTimeout);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {}
    setLeaving(true);
    setState('leaving');
    timers.current.push(
      window.setTimeout(() => {
        document.documentElement.classList.remove('intro-pending');
        setState('done');
        setLeaving(false);
      }, 950),
    );
  };

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('intro-pending') || reduce) {
      html.classList.remove('intro-pending');
      setState('done');
      return;
    }
    setState('playing');
    skipRef.current?.focus({ preventScroll: true });
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    at(900, () => setStep(1));
    at(1700, () => setStep(2));
    at(2500, () => setStep(3));
    at(4100, finish);
    const list = timers.current;
    return () => list.forEach(window.clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const rise = (on: boolean) =>
    `transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`;

  return (
    <div
      className="intro-overlay on-dark fixed inset-0 z-[45] flex-col justify-start bg-plum px-6 pt-24 text-paper transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] md:px-16 md:pt-0 md:justify-center"
      style={{ transform: leaving ? 'translateY(-101%)' : 'translateY(0)' }}
      role="status"
      aria-live="polite"
    >
      <p className={`font-display text-[clamp(5rem,22vw,15rem)] font-extrabold leading-[0.85] tracking-tight text-lilac [font-stretch:75%] ${rise(step >= 1)}`}>
        {site.intro.hi}
      </p>
      <p className={`mt-3 font-display text-[clamp(1.9rem,6vw,4.5rem)] font-bold leading-tight ${rise(step >= 2)}`}>
        {site.intro.line}
      </p>
      <p className={`mt-1 font-body text-lg text-lilac md:text-2xl ${rise(step >= 3)}`}>{site.intro.role}</p>
      <button
        ref={skipRef}
        type="button"
        onClick={finish}
        className="absolute left-6 top-6 rounded-full border-2 border-lilac/60 px-5 py-2 font-display text-sm font-semibold text-lilac transition-colors hover:bg-lilac hover:text-plum md:left-16 md:top-10"
      >
        {site.intro.skip}
      </button>
    </div>
  );
}
