import { projects } from '@/content/site';
import { t } from '@/lib/utils';
import { shotFor } from './ProjectPanel';
import { TransitionLink } from './TransitionProvider';

/** Home page project list: big titles in a column, not cards. The whole row is the link. */
export function WorkIndex() {
  return (
    <ul className="divide-y-2 divide-ink/15 border-y-2 border-ink/15">
      {projects.map((p) => (
        <li key={p.slug}>
          <TransitionLink
            href={`/work/${p.slug}`}
            variant={p.reveal}
            label={p.title}
            className="group flex flex-col gap-2 py-7 transition-[padding,background-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-plum hover:pl-6 hover:text-lilac focus-visible:bg-plum focus-visible:pl-6 focus-visible:text-lilac md:flex-row md:items-baseline md:justify-between md:gap-10 md:py-9"
          >
            {shotFor(p) && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={shotFor(p)} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover md:w-40 md:self-center" />
            )}
            <span className="font-display text-[clamp(2rem,5.6vw,4.6rem)] font-extrabold leading-[0.95] tracking-tight [font-stretch:80%]">
              {t(p.title)}
            </span>
            <span className="flex flex-col font-display text-base font-medium md:items-end md:text-right">
              <span>{t(p.year)}</span>
              <span className="opacity-75">{p.tech.map((x, i) => (i ? [', ', t(x)] : t(x)))}</span>
            </span>
          </TransitionLink>
        </li>
      ))}
    </ul>
  );
}
