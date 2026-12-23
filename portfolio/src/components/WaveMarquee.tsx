'use client';

import { useRef } from 'react';
import { useAnimationFrame, useReducedMotion } from 'framer-motion';

const UNIT = 'WEB APPS  ✳  GENERATIVE AI  ✳  BIOACOUSTICS  ✳  PROBLEM SOLVING  ✳  ';
const WAVE = 'M -100 110 ' + Array.from({ length: 16 }, () => 'q 150 -110 300 0 t 300 0').join(' ');

export function WaveMarquee() {
  const path = useRef<SVGTextPathElement>(null);
  const reduce = useReducedMotion();
  useAnimationFrame((time) => {
    const el = path.current;
    if (!el || reduce) return;
    const unit = el.getComputedTextLength() / 4;
    if (unit) el.setAttribute('startOffset', String(-((time * 0.07) % unit)));
  });
  return (
    <div className="relative border-y border-ink/10 bg-paper py-6">
      <svg viewBox="0 0 1600 220" className="h-[130px] w-full md:h-[200px]" preserveAspectRatio="xMidYMid slice" role="img" aria-label={UNIT}>
        <path id="wave-line" d={WAVE} fill="none" />
        <text className="fill-ink/50 font-display text-[68px] font-extrabold">
          <textPath ref={path} href="#wave-line">{UNIT.repeat(4)}</textPath>
        </text>
      </svg>
    </div>
  );
}
