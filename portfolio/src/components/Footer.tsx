import { site } from '@/content/site';
import { BackToTop } from './BackToTop';
import { TransitionLink } from './TransitionProvider';

export function Footer() {
  return (
    <footer className="on-dark relative -mt-10 rounded-t-[2.5rem] bg-ink px-5 pb-44 pt-16 text-paper md:-mt-16 md:rounded-t-[4rem] md:px-10 md:pb-16 md:pt-24 xl:px-16">
      <div className="mx-auto flex max-w-[84rem] flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <p className="max-w-[60%] font-display md:max-w-md text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-[0.95] tracking-tight text-lilac [font-stretch:80%]">
          {site.footer.line}
        </p>
        <nav aria-label="Footer" className="flex flex-col items-start gap-3 font-display text-lg font-semibold md:flex-row md:flex-wrap md:gap-x-8">
          {[{ label: 'Home', href: '/' }, ...site.nav].map((n) => (
            <TransitionLink key={n.href} href={n.href} className="link-sweep">
              {n.label}
            </TransitionLink>
          ))}
          <BackToTop label={site.footer.top} />
        </nav>
      </div>
      <p className="mx-auto mt-14 max-w-[84rem] text-sm opacity-70">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
