import type { Art, Tone } from '@/content/site';
import { cn } from '@/lib/utils';

const PALETTE: Record<Tone, { bg: string; a: string; b: string; c: string }> = {
  lilac: { bg: '#1C1D18', a: '#C6FF3D', b: '#10100E', c: '#F2EFE7' },
  plum: { bg: '#C6FF3D', a: '#1C1D18', b: '#10100E', c: '#F2EFE7' },
  ink: { bg: '#F2EFE7', a: '#1C1D18', b: '#C6FF3D', c: '#10100E' },
  paper: { bg: '#10100E', a: '#C6FF3D', b: '#1C1D18', c: '#F2EFE7' },
};

/**
 * Stand-in artwork made only from my colours, shown until a real screenshot is added.
 * It is abstract on purpose: it never pretends to be a screenshot of the project.
 */
export function ProjectArt({ art, tone, className }: { art: Art; tone: Tone; className?: string }) {
  const p = PALETTE[tone];
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn('h-full w-full', className)}
    >
      <rect width="800" height="600" fill={p.bg} />
      {art === 'rings' && (
        <g>
          {[520, 440, 360, 280, 200, 120].map((r, i) => (
            <circle key={r} cx="560" cy="330" r={r} fill={i % 2 === 0 ? p.a : p.bg} stroke={p.b} strokeWidth={i === 5 ? 0 : 6} />
          ))}
          <circle cx="560" cy="330" r="44" fill={p.b} />
          <circle cx="150" cy="120" r="46" fill={p.a} />
        </g>
      )}
      {art === 'stripes' && (
        <g transform="rotate(-18 400 300)">
          {Array.from({ length: 11 }).map((_, i) => (
            <rect key={i} x={-260 + i * 112} y="-200" width={i % 3 === 0 ? 70 : 38} height="1000" fill={i % 2 === 0 ? p.a : p.b} />
          ))}
          <circle cx="400" cy="300" r="120" fill={p.c} />
          <circle cx="400" cy="300" r="52" fill={p.b} />
        </g>
      )}
      {art === 'blocks' && (
        <g>
          {Array.from({ length: 12 }).map((_, i) => {
            const cx = (i % 4) * 200;
            const cy = Math.floor(i / 4) * 200;
            const kind = (i * 5 + 2) % 4;
            const fill = [p.a, p.b, p.a, p.b][(i + Math.floor(i / 4)) % 4]!;
            return (
              <g key={i} transform={`translate(${cx} ${cy})`}>
                {kind === 0 && <path d="M0 200 A200 200 0 0 1 200 0 L200 200 Z" fill={fill} />}
                {kind === 1 && <circle cx="100" cy="100" r="86" fill={fill} />}
                {kind === 2 && <path d="M0 0 H200 A200 200 0 0 1 0 200 Z" fill={fill} />}
                {kind === 3 && <rect x="14" y="14" width="172" height="172" rx="86" fill={fill} />}
              </g>
            );
          })}
        </g>
      )}
      {art === 'waves' && (
        <g fill="none" strokeLinecap="round">
          {Array.from({ length: 8 }).map((_, i) => (
            <path
              key={i}
              d={`M-20 ${90 + i * 62} C 140 ${20 + i * 62}, 260 ${170 + i * 62}, 400 ${90 + i * 62} S 660 ${10 + i * 62}, 820 ${90 + i * 62}`}
              stroke={i % 2 === 0 ? p.a : p.b}
              strokeWidth={i % 3 === 0 ? 30 : 16}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
