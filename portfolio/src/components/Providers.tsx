'use client';

import { useState, type ReactNode } from 'react';
import { HireCard } from './HireCard';
import { ChatAvatar } from './ChatAvatar';
import { AvatarStage } from './AvatarStage';
import { Intro } from './Intro';
import { Preloader } from './Preloader';
import { IntroContext, type IntroState } from './intro-context';
import { TransitionProvider } from './TransitionProvider';

export function Providers({ children }: { children: ReactNode }) {
  const [state, setState] = useState<IntroState>('pending');
  const [loaded, setLoaded] = useState(false);
  return (
    <IntroContext.Provider value={{ state, setState }}>
      <TransitionProvider>
        {children}
        {/* The avatar and intro start only after the loader has finished. */}
        {loaded && (
          <>
            {/* Full avatar from tablet up; a round chat button on phones. */}
            <div className="hidden md:contents">
              <AvatarStage />
            </div>
            {state === 'done' && (
              <>
                <ChatAvatar />
                <HireCard />
              </>
            )}
            <Intro />
          </>
        )}
        <Preloader onDone={() => setLoaded(true)} />
        <noscript>
          <style>{'.preloader{display:none}'}</style>
        </noscript>
      </TransitionProvider>
    </IntroContext.Provider>
  );
}
