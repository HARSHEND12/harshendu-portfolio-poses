'use client';
import { createContext, useContext } from 'react';

/** pending = not decided yet, playing = intro on screen, leaving = intro lifting away, done = normal site */
export type IntroState = 'pending' | 'playing' | 'leaving' | 'done';

export const IntroContext = createContext<{ state: IntroState; setState: (s: IntroState) => void }>({
  state: 'pending',
  setState: () => {},
});

export const useIntro = () => useContext(IntroContext);
