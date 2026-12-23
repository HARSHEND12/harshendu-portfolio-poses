'use client';

import { useRef, useState } from 'react';
import { projects, site } from '@/content/site';
import { TransitionLink } from './TransitionProvider';

const RESUME = '/resume.pdf';

/** Everything a recruiter needs, on one card. All text comes from content/site.ts. */
export function HireCard() {
  const box = useRef<HTMLDialogElement>(null);
  const [resume, setResume] = useState(false);
  const c = site.contact;
  const edu = site.education[0];
  const close = () => box.current?.close();
  const open = () => {
    box.current?.showModal();
    // The résumé button appears only once public/resume.pdf exists.
    fetch(RESUME, { method: 'HEAD' }).then((r) => setResume(r.ok)).catch(() => setResume(false));
  };
  const heading = 'mt-6 font-display text-xs font-bold uppercase tracking-[0.2em] text-plum';
  const ghost = 'rounded-full border border-ink/25 px-5 py-2.5 font-display text-sm font-semibold';

  return (
    <>
      <button type="button" onClick={open} className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] left-4 z-50 rounded-full bg-plum px-5 py-3 font-display text-sm font-bold text-paper shadow-xl">
        Hire me in 30s
      </button>
      <dialog
        ref={box}
        aria-labelledby="hire-title"
        onClick={(e) => e.target === box.current && close()}
        className="m-auto max-h-[88svh] w-[min(36rem,calc(100vw-1.5rem))] overflow-y-auto rounded-3xl border border-ink/15 bg-lilac p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="hire-title" className="font-display text-3xl font-extrabold leading-tight">{site.name}</h2>
              <p className="font-display text-base font-medium opacity-75">{site.role}</p>
            </div>
            <button type="button" onClick={close} aria-label="Close" className="h-10 w-10 shrink-0 rounded-full border border-ink/25 text-xl leading-none">×</button>
          </div>
          {edu && <p className="mt-4 text-base">{edu.title}, {edu.place} ({edu.when})</p>}

          <h3 className={heading}>Top projects</h3>
          <ul className="mt-2 divide-y divide-ink/10">
            {projects.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <TransitionLink href={`/work/${p.slug}`} label={p.title} onClick={close} className="flex justify-between gap-4 py-3 font-display hover:text-plum">
                  <span className="text-base font-semibold">{p.title}</span>
                  <span className="text-right text-sm opacity-60">{p.tech.slice(0, 2).join(', ')}</span>
                </TransitionLink>
              </li>
            ))}
          </ul>

          <h3 className={heading}>Skills</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {site.skills.map((s) => (
              <li key={s} className="rounded-full bg-ink/10 px-3 py-1 font-display text-sm">{s}</li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2">
            <a href={`mailto:${c.email}`} className="rounded-full bg-plum px-5 py-2.5 font-display text-sm font-bold text-paper">Email me</a>
            {resume && <a href={RESUME} download className={ghost}>Download résumé</a>}
            <a href={c.github} target="_blank" rel="noreferrer" className={ghost}>GitHub</a>
            <a href={c.linkedin} target="_blank" rel="noreferrer" className={ghost}>LinkedIn</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
