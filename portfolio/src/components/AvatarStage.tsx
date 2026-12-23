'use client';

import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import { AVATAR_HIT } from '@/lib/avatar-hit';
import { SECTION_POSES, type PoseName } from '@/lib/poses';
import { clamp } from '@/lib/utils';
import { useIntro } from './intro-context';

/**
 * One avatar image (the waving pose), animated only with transforms.
 *
 * Layers, outside in:
 *  1. position + size  -> follows the sections as you scroll (springs)
 *  2. hop              -> intro arrival and tap reaction
 *  3. lean             -> tilts toward the cursor
 *  4. breathing        -> a very small idle movement
 *  5. clip + image     -> on small screens the avatar becomes a round "peek" in the corner
 */

const IMG_W = 539;
const IMG_H = 1215;
const BASE_H = 1000;
const BASE_W = (BASE_H * IMG_W) / IMG_H;
/** Share of the avatar's height hidden when it turns into the corner bubble. */
const BUBBLE_CUT = 0.58;

type Bp = 'compact' | 'mid' | 'wide';
type Preset = { x?: number; edge?: 'left' | 'right'; h: number; lift?: number; bubble?: boolean; rot?: number };

const BUBBLE: Preset = { edge: 'right', h: 0.42, bubble: true };

/** Where the avatar stands for each kind of section. h = height as a share of the screen height. */
const PRESETS: Record<string, Record<Bp, Preset>> = {
  intro: { compact: { x: 0.5, h: 0.5 }, mid: { x: 0.7, h: 0.8 }, wide: { x: 0.7, h: 0.88 } },
  hero: { compact: { x: 0.62, h: 0.52 }, mid: { x: 0.78, h: 0.84 }, wide: { x: 0.78, h: 0.9 } },
  left: { compact: BUBBLE, mid: BUBBLE, wide: { x: 0.15, h: 0.74, rot: -2 } },
  right: { compact: BUBBLE, mid: BUBBLE, wide: { x: 0.86, h: 0.74, rot: 2 } },
  peek: { compact: { x: 0.8, h: 0.34 }, mid: { x: 0.5, h: 0.42 }, wide: { x: 0.5, h: 0.44 } },
  default: { compact: BUBBLE, mid: BUBBLE, wide: { x: 0.94, h: 0.4 } },
};

const bpOf = (vw: number): Bp => (vw < 1024 ? 'compact' : vw < 1280 ? 'mid' : 'wide');

type Pose = { cx: number; s: number; lift: number; rot: number; bubble: number };
type Anchor = { id: string; key: string; top: number; h: number };

function resolve(key: string, vw: number, vh: number): Pose {
  const set = PRESETS[key] ?? PRESETS.default!;
  const p = set[bpOf(vw)];
  const H = Math.min(p.h * vh, p.bubble ? 300 : 1100);
  const s = H / BASE_H;
  const W = BASE_W * s;
  let cx = p.edge === 'right' ? vw - 16 - W / 2 : p.edge === 'left' ? 16 + W / 2 : (p.x ?? 0.5) * vw;
  cx = clamp(cx, W / 2 + 8, vw - W / 2 - 8);
  const lift = p.bubble ? 16 - BUBBLE_CUT * H : (p.lift ?? 0) * vh;
  return { cx, s, lift, rot: p.rot ?? 0, bubble: p.bubble ? 1 : 0 };
}

/**
 * Picks the section the visitor is currently reading and returns its pose. The avatar then glides there
 * on a spring, so it never rests halfway between two spots on top of the text.
 */
function sample(anchors: Anchor[], scrollY: number, vw: number, vh: number): Pose & { id: string } {
  if (anchors.length === 0) return { ...resolve('default', vw, vh), id: '' };
  const line = scrollY + vh * 0.5;
  let active = anchors[0]!;
  for (const a of anchors) if (a.top <= line) active = a;
  return { ...resolve(active.key, vw, vh), id: active.id };
}

export function AvatarStage() {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const { state } = useIntro();
  const { scrollY } = useScroll();

  const stateRef = useRef(state);
  const reduceRef = useRef(false);
  const anchorsRef = useRef<Anchor[]>([]);
  const pose = useRef<Pose>({ cx: 0, s: 0.3, lift: 0, rot: 0, bubble: 0 });
  const taps = useRef(0);
  const bubbleTimer = useRef<number | undefined>(undefined);
  const touchTimer = useRef<number | undefined>(undefined);
  const arrived = useRef(false);

  const [ready, setReady] = useState(false);
  const [broken, setBroken] = useState(false);
  const [said, setSaid] = useState<string | null>(null);

  const [look, setLook] = useState<{ pose: PoseName; flip: boolean; id: string }>({ pose: 'wave', flip: false, id: '' });
  const heard = useRef(new Set<string>());

  const spring = { stiffness: 105, damping: 22, mass: 1 };
  const px = useSpring(0, spring);
  const sc = useSpring(0.3, spring);
  const lift = useSpring(0, spring);
  const rot = useSpring(0, spring);
  const bub = useSpring(0, { stiffness: 120, damping: 24 });

  const hopY = useMotionValue(0);
  const hopSY = useMotionValue(1);
  const hopRot = useMotionValue(0);
  const arriveY = useMotionValue(0);

  const leanRot = useSpring(0, { stiffness: 140, damping: 16, mass: 0.6 });
  const leanX = useSpring(0, { stiffness: 140, damping: 16, mass: 0.6 });
  const leanSY = useSpring(1, { stiffness: 140, damping: 16, mass: 0.6 });

  const moveRot = useSpring(
    useTransform(useVelocity(px), (v) => clamp(v / 120, -8, 8)),
    { stiffness: 120, damping: 18 },
  );
  const totalLean = useTransform([leanRot, moveRot], ([a, b]) => (a as number) + (b as number));
  const x = useTransform(px, (v) => v);
  const y = useTransform(lift, (v) => -v);
  const hopTotalY = useTransform([hopY, arriveY], ([a, b]) => (a as number) + (b as number));
  const clipPath = useTransform(
    bub,
    [0, 1],
    ['inset(-5% -60% 0% -60% round 0px)', `inset(0% 0% ${BUBBLE_CUT * 100}% 0% round 600px)`],
  );
  const bubbleBg = useTransform(bub, [0, 1], ['rgba(217,201,227,0)', 'rgba(217,201,227,1)']);
  const shadowOpacity = useTransform(bub, [0, 0.6], [0.9, 0]);

  // Speech bubble follows the head.
  const bubbleX = useTransform([px, sc], ([p, s]) => {
    if (typeof window === 'undefined') return 0;
    const cx = (p as number) + BASE_W / 2;
    const w = BASE_W * (s as number);
    const side = cx > window.innerWidth / 2 ? -1 : 1;
    return clamp(cx + side * (w * 0.5 + 96), 112, window.innerWidth - 112);
  });
  const bubbleY = useTransform([lift, sc], ([l, s]) => {
    if (typeof window === 'undefined') return 0;
    const top = window.innerHeight - (l as number) - BASE_H * (s as number);
    return Math.max(top + BASE_H * (s as number) * 0.05, 84);
  });

  useEffect(() => {
    stateRef.current = state;
  }, [state]);
  useEffect(() => {
    reduceRef.current = !!reduce;
  }, [reduce]);

  const place = useCallback(
    (jump = false) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const intro = stateRef.current === 'pending' || stateRef.current === 'playing';
      const v = intro
        ? resolve('intro', vw, vh)
        : sample(anchorsRef.current, window.scrollY, vw, vh);
      const id = 'id' in v ? (v.id as string) : '';
      const pose_ = intro ? 'wave' : (SECTION_POSES[id]?.pose ?? (id ? 'wave' : 'present'));
      // The presenting hand points left; mirror it when standing on the left so it points at the content.
      const flip = pose_ === 'present' && v.cx < vw / 2;
      setLook((l) => (l.pose === pose_ && l.flip === flip && l.id === id ? l : { pose: pose_, flip, id }));
      const snap = jump || reduceRef.current;
      const apply = (mv: typeof px, val: number) => (snap ? mv.jump(val) : mv.set(val));
      apply(px, v.cx - BASE_W / 2);
      apply(sc, v.s);
      apply(lift, v.lift);
      apply(rot, v.rot);
      apply(bub, v.bubble);
      pose.current = v;
    },
    [px, sc, lift, rot, bub],
  );

  const collect = useCallback(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-avatar]'));
    anchorsRef.current = els
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { id: el.getAttribute('aria-labelledby') ?? '', key: el.dataset.avatar ?? 'default', top: r.top + window.scrollY, h: r.height };
      })
      .sort((a, b) => a.top - b.top);
    place();
  }, [place]);

  // First placement: jump straight there, then reveal.
  useEffect(() => {
    if (state === 'pending') return;
    collect();
    place(true);
    setReady(true);
  }, [state, collect, place]);

  // Intro: the avatar arrives from below with a bounce.
  useEffect(() => {
    if (state !== 'playing' || arrived.current) return;
    arrived.current = true;
    const vh = window.innerHeight;
    arriveY.jump(vh * 1.2);
    const controls = animate(arriveY, 0, { type: 'spring', stiffness: 70, damping: 9, mass: 1.1, delay: 0.35 });
    return () => controls.stop();
  }, [state, arriveY]);

  // When the intro hands over to the page, glide to the page's own pose.
  useEffect(() => {
    if (state === 'leaving' || state === 'done') place();
  }, [state, place]);

  // Re-measure the page's sections when the route or layout changes.
  useEffect(() => {
    const timers = [60, 350, 900, 1800].map((d) => window.setTimeout(collect, d));
    return () => timers.forEach(window.clearTimeout);
  }, [pathname, collect]);

  useEffect(() => {
    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        collect();
      });
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    const onResize = () => {
      collect();
      place(true);
    };
    window.addEventListener('resize', onResize);
    void document.fonts?.ready.then(schedule);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
    };
  }, [collect, place]);

  useMotionValueEvent(scrollY, 'change', () => {
    if (stateRef.current === 'pending' || stateRef.current === 'playing') return;
    place();
  });

  // Lean toward the cursor (or the last touch).
  useEffect(() => {
    if (reduce) return;
    const relax = () => {
      leanRot.set(0);
      leanX.set(0);
      leanSY.set(1);
    };
    const onMove = (e: PointerEvent) => {
      const p = pose.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const headY = vh - p.lift - BASE_H * p.s * 0.92;
      const nx = clamp((e.clientX - p.cx) / (vw * 0.5), -1, 1);
      const ny = clamp((e.clientY - headY) / (vh * 0.5), -1, 1);
      leanRot.set(nx * 4);
      leanX.set(nx * 10);
      leanSY.set(1 - ny * 0.012);
      if (e.pointerType !== 'mouse') {
        window.clearTimeout(touchTimer.current);
        touchTimer.current = window.setTimeout(relax, 1400);
      }
    };
    const onLeave = () => relax();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.clearTimeout(touchTimer.current);
    };
  }, [reduce, leanRot, leanX, leanSY]);

  const tap = useCallback(() => {
    const lines = site.avatar.tapLines;
    setSaid(lines[taps.current % lines.length] ?? null);
    taps.current += 1;
    window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setSaid(null), 2400);
    if (reduceRef.current) return;
    animate(hopY, [0, -52, 0], { duration: 0.75, times: [0, 0.42, 1], ease: 'easeOut' });
    animate(hopSY, [1, 1.05, 0.94, 1.02, 1], { duration: 0.75 });
    animate(hopRot, [0, -3, 3, -1.5, 0], { duration: 0.85 });
  }, [hopY, hopSY, hopRot]);

  useEffect(() => () => window.clearTimeout(bubbleTimer.current), []);

  const shown: PoseName = said && site.avatar.tapLines.includes(said as never) ? 'wave' : look.pose;

  // A small squash each time the pose changes.
  useEffect(() => {
    if (!reduceRef.current) animate(hopSY, [1, 0.95, 1.025, 1], { duration: 0.45 });
  }, [shown, hopSY]);

  // Narrate each section once, only when there is room to stand beside it.
  useEffect(() => {
    const line = SECTION_POSES[look.id]?.line;
    if (!line || state !== 'done' || heard.current.has(look.id) || pose.current.bubble) return;
    const t = window.setTimeout(() => {
      heard.current.add(look.id);
      setSaid(line);
      window.clearTimeout(bubbleTimer.current);
      bubbleTimer.current = window.setTimeout(() => setSaid(null), 2600);
    }, 700);
    return () => window.clearTimeout(t);
  }, [look.id, state]);

  const onTop = state === 'pending' || state === 'playing' || state === 'leaving';

  return (
    <>
      <div
        className={`pointer-events-none fixed inset-0 ${onTop ? 'z-50' : 'z-30'}`}
        style={{ contain: 'layout style' }}
      >
        <motion.div
          style={{
            x,
            y,
            scale: sc,
            rotate: rot,
            width: BASE_W,
            height: BASE_H,
            transformOrigin: '50% 100%',
            position: 'absolute',
            left: 0,
            bottom: 0,
            willChange: 'transform',
            opacity: ready ? 1 : 0,
          }}
          className="transition-opacity duration-500"
        >
          <motion.div
            style={{ y: hopTotalY, scaleY: hopSY, rotate: hopRot, transformOrigin: '50% 100%' }}
            className="h-full w-full"
          >
            <motion.div
              style={{ rotate: totalLean, x: leanX, scaleY: leanSY, transformOrigin: '50% 100%' }}
              className="h-full w-full"
            >
              <motion.div
                className="relative h-full w-full"
                style={{ transformOrigin: '50% 100%' }}
                animate={reduce ? undefined : { scaleY: [1, 1.008, 1] }}
                transition={reduce ? undefined : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <motion.div
                  aria-hidden="true"
                  style={{ opacity: shadowOpacity }}
                  className="absolute -bottom-[1.2%] left-1/2 h-[3.2%] w-[78%] -translate-x-1/2 rounded-[50%] bg-ink/30 blur-[10px]"
                />
                <motion.div className="relative h-full w-full" style={{ clipPath, backgroundColor: bubbleBg }}>
                  {broken ? (
                    <div className="flex h-full w-full items-start justify-center pt-[6%] font-display text-[18rem] font-extrabold text-plum">
                      HG
                    </div>
                  ) : (
                    <div className={`h-full w-full ${look.id === 'hero-title' ? 'avatar-float' : ''}`} style={{ transform: look.flip && shown === 'present' ? 'scaleX(-1)' : undefined }}>
                    <picture className={`block h-full w-full transition-opacity duration-200 ${shown === 'wave' ? '' : 'opacity-0'}`}>
                      <source srcSet="/avatar/wave.webp" type="image/webp" />
                      <img
                        src="/avatar/wave.png"
                        width={IMG_W}
                        height={IMG_H}
                        alt=""
                        draggable={false}
                        fetchPriority="high"
                        decoding="async"
                        onError={() => setBroken(true)}
                        className="pointer-events-none block h-full w-full select-none object-contain object-bottom"
                      />
                    </picture>
                    {(['present', 'think', 'open'] as const).map((n) => (
                      <img
                        key={n}
                        src={`/avatar/${n}.webp`}
                        alt=""
                        draggable={false}
                        className={`pointer-events-none absolute left-[-50%] top-0 h-full w-[200%] max-w-none select-none transition-opacity duration-200 ${shown === n ? '' : 'opacity-0'}`}
                      />
                    ))}
                    </div>
                  )}
                  {!reduce && (
                    <motion.div key={shown} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[55%]"
                      initial={{ opacity: 1, rotate: 0, scale: 0.6 }} animate={{ opacity: 0, rotate: 140, scale: 1.35 }} transition={{ duration: 0.9 }}>
                      {Array.from({ length: 10 }, (_, i) => (
                        <span key={i} className="absolute h-4 w-4 rounded-full bg-[#ffd97a] shadow-[0_0_18px_6px_rgba(255,217,122,0.7)]"
                          style={{ transform: `translate(${Math.cos(i * 0.628) * 260}px, ${Math.sin(i * 0.628) * 90}px)` }} />
                      ))}
                    </motion.div>
                  )}
                  {/* Keyboard and screen-reader button. It does not catch the pointer, so it can't block links. */}
                  <button
                    type="button"
                    onClick={tap}
                    aria-label={site.avatar.label}
                    className="pointer-events-none absolute inset-0 rounded-3xl focus-visible:pointer-events-auto focus-visible:outline-[6px]"
                  />
                  {/* Pointer target shaped like the avatar, so only the figure itself is tappable. */}
                  <div
                    aria-hidden="true"
                    onPointerDown={tap}
                    className="pointer-events-auto absolute inset-0 cursor-pointer touch-manipulation"
                    style={{ clipPath: AVATAR_HIT }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div style={{ x: bubbleX, y: bubbleY }} className="absolute left-0 top-0">
          <AnimatePresence>
            {said && (
              <motion.div
                key={said}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 10 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: reduce ? 1 : 0.85 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                className="w-max max-w-[13rem] -translate-x-1/2 rounded-3xl bg-plum px-4 py-3 text-center font-display text-base font-semibold leading-snug text-paper shadow-[0_10px_30px_-10px_rgba(34,23,48,0.6)]"
              >
                {said}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
      <p className="sr-only" aria-live="polite">
        {said}
      </p>
    </>
  );
}
