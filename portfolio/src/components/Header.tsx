'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import { Magnetic } from './Magnetic';
import { TransitionLink } from './TransitionProvider';

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-3">
        <nav
          aria-label="Main"
          className="pointer-events-auto flex items-center gap-1 rounded-full bg-paper/85 p-1.5 pl-5 shadow-[0_10px_30px_-14px_rgba(34,23,48,0.5)] ring-1 ring-plum/15 backdrop-blur-md"
        >
          <TransitionLink
            href="/"
            aria-label={`${site.name}, home`}
            className="mr-2 font-display text-lg font-extrabold tracking-tight text-plum"
          >
            {site.firstName}
          </TransitionLink>
          <ul className="hidden items-center gap-1 md:flex">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Magnetic strength={0.25}>
                  <TransitionLink
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={`relative block rounded-full px-5 py-2.5 font-display text-[0.95rem] font-semibold transition-colors ${
                      isActive(item.href) ? 'text-paper' : 'text-ink hover:bg-lilac/60'
                    }`}
                  >
                    {isActive(item.href) && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-plum"
                      />
                    )}
                    {item.label}
                  </TransitionLink>
                </Magnetic>
              </li>
            ))}
          </ul>
          <button
            ref={menuBtn}
            type="button"
            className="ml-2 flex h-11 items-center gap-2 rounded-full bg-plum px-5 font-display text-[0.95rem] font-semibold text-paper md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            className="on-dark fixed inset-0 z-[38] flex flex-col justify-center bg-plum px-8 text-paper md:hidden"
          >
            <ul className="space-y-2">
              {[{ label: 'Home', href: '/' }, ...site.nav].map((item, i) => (
                <li key={item.href}>
                  <TransitionLink
                    ref={i === 0 ? firstLink : undefined}
                    href={item.href}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className="block py-1 font-display text-[clamp(3rem,16vw,5rem)] font-extrabold leading-none tracking-tight [font-stretch:75%] aria-[current=page]:text-lilac"
                  >
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
