'use client';

import { animate, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { site, getProject, type Reveal } from '@/content/site';
import { EASE } from '@/lib/motion';

type GoOptions = { variant?: 'wipe' | 'iris'; label?: string; x?: number; y?: number };
const Ctx = createContext<{ go: (href: string, opts?: GoOptions) => void }>({ go: () => {} });
export const useGo = () => useContext(Ctx);

/** One quiet line under each page name. Edit freely. */
const captionFor = (pathname: string) =>
  pathname.startsWith('/work/') ? 'Opening the project' : pathname.startsWith('/work') ? 'Gathering the projects' : pathname.startsWith('/about') ? 'The story so far' : pathname.startsWith('/contact') ? 'Opening a line' : 'Back to the start';

const labelFor = (pathname: string) => {
  if (pathname === '/') return site.firstName;
  if (pathname.startsWith('/work/')) return getProject(pathname.split('/')[2] ?? '')?.title ?? site.nav[0]!.label;
  return site.nav.find((n) => pathname.startsWith(n.href))?.label ?? site.firstName;
};

const CURTAIN_CSS = `
.tl-ring{animation:tl-spin 1.1s linear infinite}
.tl-letter{animation:tl-up .6s cubic-bezier(.22,1,.36,1) both}
.tl-fade{animation:tl-in .6s .35s ease both}
.tl-line{animation:tl-fill 1.2s .2s cubic-bezier(.65,0,.35,1) both}
@keyframes tl-spin{to{rotate:360deg}}
@keyframes tl-up{from{translate:0 110%}}
@keyframes tl-in{from{opacity:0;translate:0 8px}}
@keyframes tl-fill{from{scale:0 1}}
`;

/**
 * Page transitions: a dark loading curtain covers the page, the route changes underneath,
 * then the curtain lifts. Project links open the curtain as an iris from the tap point.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const overlayRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const pending = useRef<string | null>(null);
  const failTimer = useRef<number | undefined>(undefined);
  const mode = useRef<'wipe' | 'iris'>('wipe');
  const [label, setLabel] = useState('');
  const [page, setPage] = useState({ caption: '', number: 0, run: 0 });
  const coveredAt = useRef(0);
  const back = useRef(false);

  const reveal = useCallback(async () => {
    const el = overlayRef.current;
    if (!el) return;
    window.clearTimeout(failTimer.current);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const r = Math.hypot(vw, vh);
    if (mode.current === 'iris') {
      await animate(
        el,
        { clipPath: [`circle(${r}px at ${vw / 2}px ${vh * 0.45}px)`, `circle(0px at ${vw / 2}px ${vh * 0.45}px)`] },
        { duration: 0.7, ease: EASE },
      );
    } else {
      await animate(el, { clipPath: ['inset(0% 0% 0% 0%)', back.current ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)'] }, { duration: 0.65, ease: EASE });
    }
    el.style.visibility = 'hidden';
    busy.current = false;
    document.getElementById('main')?.focus({ preventScroll: true });
  }, []);

  // When the new route has rendered, lift the curtain.
  useEffect(() => {
    if (pending.current && pathname === pending.current) {
      pending.current = null;
      // Hold long enough for the loading line to finish, even when the page is instant.
      const id = window.setTimeout(() => void reveal(), Math.max(250, 1400 - (performance.now() - coveredAt.current)));
      return () => window.clearTimeout(id);
    }
  }, [pathname, reveal]);

  const go = useCallback(
    async (href: string, opts: GoOptions = {}) => {
      if (busy.current) return;
      const target = new URL(href, window.location.href);
      const samePage = target.pathname === window.location.pathname;
      const el = overlayRef.current;
      if (samePage || reduce || !el) {
        router.push(href);
        return;
      }
      busy.current = true;
      mode.current = opts.variant ?? 'wipe';
      setLabel(opts.label ?? labelFor(target.pathname));
      el.style.visibility = 'visible';
      // Pages further along the menu slide in from the right, earlier ones from the left.
      const rank = (p: string) => site.nav.findIndex((n) => p.startsWith(n.href));
      back.current = rank(target.pathname) < rank(window.location.pathname);
      const number = site.nav.findIndex((n) => target.pathname.startsWith(n.href)) + 1;
      setPage((v) => ({ caption: captionFor(target.pathname), number, run: v.run + 1 }));
      coveredAt.current = performance.now();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (mode.current === 'iris') {
        const x = opts.x ?? vw / 2;
        const y = opts.y ?? vh / 2;
        const r = Math.hypot(vw, vh);
        await animate(el, { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 0.7, ease: EASE });
      } else {
        await animate(el, { clipPath: [back.current ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)', 'inset(0% 0% 0% 0%)'] }, { duration: 0.55, ease: EASE });
      }
      pending.current = target.pathname;
      router.push(href);
      // Safety net: never leave the curtain up if the route is slow or fails.
      failTimer.current = window.setTimeout(() => void reveal(), 5000);
    },
    [reduce, reveal, router],
  );

  const value = useMemo(() => ({ go }), [go]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-lilac px-6"
        style={{ visibility: 'hidden', clipPath: 'inset(100% 0% 0% 0%)' }}
      >
        <style>{CURTAIN_CSS}</style>
        {/* Keyed so every navigation replays the animation. */}
        <div key={page.run} className="flex w-full max-w-md flex-col items-center text-center">
          <div className="relative h-20 w-20">
            <span className="tl-ring absolute inset-0 rounded-full border border-ink/15 border-t-plum" />
            <span className="absolute inset-2 overflow-hidden rounded-full bg-[#e4e0d8]">
              <img src="/avatar/wave.webp" alt="" className="absolute left-[-118%] top-[-6%] w-[300%] max-w-none" />
            </span>
          </div>
          <p className="tl-fade mt-8 font-display text-xs font-semibold tracking-[0.35em] text-plum">
            {page.number ? `${String(page.number).padStart(2, '0')} / ${String(site.nav.length).padStart(2, '0')}` : 'HOME'}
          </p>
          <p className="mt-3 overflow-hidden pb-2 font-display text-[clamp(2.2rem,7vw,4.5rem)] font-bold leading-tight tracking-tight text-ink">
            {Array.from(label).map((c, i) => (
              <span key={i} className="tl-letter inline-block whitespace-pre" style={{ animationDelay: `${0.2 + Math.min(i, 24) * 0.03}s` }}>
                {c}
              </span>
            ))}
          </p>
          <span className="mt-4 h-px w-full overflow-hidden bg-ink/15">
            <span className="tl-line block h-full w-full origin-left bg-plum" />
          </span>
          <p className="tl-fade mt-4 font-body text-base italic text-ink/60">{page.caption}</p>
        </div>
      </div>
    </Ctx.Provider>
  );
}

type LinkProps = Omit<ComponentPropsWithRef<'a'>, 'href'> & {
  href: string;
  variant?: 'wipe' | 'iris' | Reveal;
  label?: string;
};

/** A Next.js link that plays the page transition. Falls back to a normal link for new tabs and modifier keys. */
export function TransitionLink({ href, variant = 'wipe', label, onClick, children, ...rest }: LinkProps) {
  const { go } = useGo();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    let x = e.clientX;
    let y = e.clientY;
    if (e.detail === 0) {
      // Keyboard activation: open the iris from the middle of the link.
      const r = e.currentTarget.getBoundingClientRect();
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
    }
    go(href, { variant: variant === 'wipe' ? 'wipe' : 'iris', label, x, y });
  };
  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
