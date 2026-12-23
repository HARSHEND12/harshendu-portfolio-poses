import type { ReactNode } from 'react';
import { isTodo } from '@/content/site';

export const cn = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

/** Renders text; anything still marked [TODO] gets a bright highlight so it is easy to spot. */
export function t(text: string): ReactNode {
  return isTodo(text) ? <mark className="todo">{text}</mark> : text;
}

export const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
