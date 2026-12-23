'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { site } from '@/content/site';
import { TransitionLink } from './TransitionProvider';

/** Phone-only stand-in for the full avatar: a round face that opens a small chat card. */
export function ChatAvatar() {
  const path = usePathname();
  // The card stays open only on the page where it was opened.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;

  return (
    <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 z-50 md:hidden">
      <style>{'@media (max-width:767px){footer{padding-bottom:6.5rem!important}}'}</style>
      {open && (
        <div id="chat-card" className="absolute bottom-20 right-0 w-[min(17rem,calc(100vw-2rem))] rounded-3xl rounded-br-md border border-ink/15 bg-lilac p-4 text-ink shadow-2xl">
          <p className="font-display text-base font-semibold leading-snug">Hi, I’m {site.firstName}. Where would you like to go?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {site.nav.map((n) => (
              <TransitionLink key={n.href} href={n.href} label={n.label} className="rounded-full bg-plum px-4 py-2 font-display text-sm font-semibold text-paper">
                {n.label}
              </TransitionLink>
            ))}
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpenOn(open ? null : path)}
        aria-expanded={open}
        aria-controls="chat-card"
        aria-label={open ? 'Close chat' : site.avatar.label}
        className="relative block h-16 w-16 overflow-hidden rounded-full border-2 border-plum bg-[#e4e0d8] shadow-xl"
      >
        {/* Crop of the waving pose, framed on the face. */}
        <img src="/avatar/wave.webp" alt="" className="absolute left-[-118%] top-[-6%] w-[300%] max-w-none" />
      </button>
    </div>
  );
}
