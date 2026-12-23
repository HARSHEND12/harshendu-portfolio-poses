import type { ReactNode } from 'react';
import { isTodo, realLink, type Tone } from '@/content/site';
import { cn } from '@/lib/utils';
import { Magnetic } from './Magnetic';
import { TransitionLink } from './TransitionProvider';

const TONES: Record<Tone, string> = {
  paper: 'bg-paper text-ink',
  lilac: 'bg-lilac text-ink',
  plum: 'bg-plum text-paper on-dark',
  ink: 'bg-ink text-paper on-dark',
};

/**
 * A page section drawn as a "sheet" that slides over the one before it.
 * `avatar` tells my avatar where to stand while this section is on screen.
 */
export function Sheet({
  tone,
  avatar,
  first,
  id,
  labelledBy,
  className,
  children,
}: {
  tone: Tone;
  avatar?: string;
  first?: boolean;
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-avatar={avatar}
      aria-labelledby={labelledBy}
      className={cn(
        'relative',
        TONES[tone],
        !first && '-mt-10 rounded-t-[2.5rem] pt-20 md:-mt-16 md:rounded-t-[4rem] md:pt-28',
        'pb-24 md:pb-32',
        className,
      )}
    >
      {children}
    </section>
  );
}

export const Container = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('mx-auto w-full max-w-[84rem] px-5 md:px-10 xl:px-16', className)}>{children}</div>
);

const VARIANT = { primary: 'btn-primary', light: 'btn-light', ghost: 'btn-ghost' } as const;

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'light' | 'ghost';
  external?: boolean;
  className?: string;
};

/** A magnetic button-link. If the link is still a [TODO], it shows as a disabled, highlighted placeholder. */
export function ButtonLink({ href, children, variant = 'primary', external, className }: ButtonProps) {
  const cls = cn('btn', VARIANT[variant], className);
  if (isTodo(href)) {
    return (
      <span aria-disabled="true" className={cn('btn border-2 border-dashed border-current opacity-80', className)}>
        {children} <mark className="todo text-sm">[TODO] link</mark>
      </span>
    );
  }
  const url = realLink(href) ?? href;
  const isExternal = external ?? /^(https?:|mailto:)/.test(url);
  return (
    <Magnetic>
      {isExternal ? (
        <a
          href={url}
          className={cls}
          {...(url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      ) : (
        <TransitionLink href={url} className={cls}>
          {children}
        </TransitionLink>
      )}
    </Magnetic>
  );
}
