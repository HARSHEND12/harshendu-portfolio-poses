const ART = {
  code: ['...#..#...', '..#..#.#..', '.#...#..#.', '#...#....#', '.#..#...#.', '..##...#..', '...#..#...'],
  cursor: ['#.....', '##....', '###...', '####..', '#####.', '######', '###...', '#.##..', '...##.'],
  star: ['...#...', '...#...', '..###..', '###.###', '..###..', '...#...', '...#...'],
  bolt: ['...##', '..##.', '.##..', '#####', '..##.', '.##..', '##...'],
};

export type IconSpec = { name: keyof typeof ART; className: string; delay?: number };

/** Blocky "3D" icons: the same pixel grid stacked a few times to fake depth. */
export function FloatingIcons({ items }: { items: IconSpec[] }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map(({ name, className, delay = 0 }, k) => {
        const rows = ART[name];
        return (
          <svg key={k} viewBox={`0 0 ${rows[0].length + 2} ${rows.length + 2}`} className={`voxel absolute drop-shadow-2xl ${className}`} style={{ animationDelay: `${-delay}s` }}>
            {[1.2, 0.9, 0.6, 0.3, 0].map((d) =>
              rows.flatMap((row, y) =>
                [...row].map((c, x) =>
                  c === '#' ? (
                    <rect key={`${d}-${x}-${y}`} x={x + d} y={y + d} width="0.94" height="0.94" fill={d ? '#3b4320' : (x + y) % 3 ? '#C6FF3D' : '#e4ff9c'} />
                  ) : null,
                ),
              ),
            )}
          </svg>
        );
      })}
    </div>
  );
}
