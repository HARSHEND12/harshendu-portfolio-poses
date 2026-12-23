import type { ReactNode } from 'react';

// Re-mounts on every navigation, so the soft arrival animation plays each time.
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
