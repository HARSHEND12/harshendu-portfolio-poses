export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="flex min-h-[100svh] items-center justify-center bg-paper">
      <span className="sr-only">Loading</span>
      <div aria-hidden="true" className="flex gap-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-4 w-4 rounded-full bg-plum"
            style={{ animation: 'dot-bounce 1s ease-in-out infinite', animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
