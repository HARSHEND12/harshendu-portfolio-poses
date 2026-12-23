'use client';
import { useEffect, useState } from 'react';

/** The one easing curve used for big moves across the site: quick start, long soft landing. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** True only for devices with a real hovering mouse (so magnetic effects stay off on touch). */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return fine;
}
