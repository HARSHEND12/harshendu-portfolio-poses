import { SHEET_FOR_TONE, projects, type Project } from '@/content/site';
import { t } from '@/lib/utils';
import { ProjectArt } from './ProjectArt';
import { ProjectReveal } from './ProjectReveal';
import { TransitionLink } from './TransitionProvider';
import { Container, Sheet } from './ui';

// Used when a project has no `image` of its own in site.ts.
const SHOTS: Record<string, string> = {
  'sic-web-interface': '/projects/nexora.png',
  'prakriti-sonar': '/projects/prakriti-sonar.png',
  'gen-ai-works': '/projects/gen-ai-works.png',
};
export const shotFor = (p: Project) => p.image ?? SHOTS[p.slug];

export function ProjectVisual({ p, className }: { p: Project; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.25rem] md:rounded-[2rem] ${className ?? ''} ${shotFor(p) ? '!aspect-[4/3]' : ''}`}>
      {shotFor(p) ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={shotFor(p)} alt={p.imageAlt ?? `Screenshot of ${p.title}`} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <>
          <ProjectArt art={p.art} tone={p.tone} />
          <span className="absolute bottom-4 left-4 rounded-md bg-[#ffe08a] px-2 py-1 font-display text-sm font-medium text-ink">
            [TODO] add a screenshot
          </span>
        </>
      )}
    </div>
  );
}

function Words({ p, open, big = true }: { p: Project; open: string; big?: boolean }) {
  return (
    <div>
      <h2
        className={`font-display font-extrabold leading-[0.92] tracking-tight [font-stretch:80%] ${
          big ? 'text-[clamp(2.6rem,6.4vw,5.6rem)]' : 'text-[clamp(2.2rem,4.6vw,3.8rem)]'
        }`}
      >
        <TransitionLink href={`/work/${p.slug}`} variant={p.reveal} label={p.title} className="hover:underline decoration-[0.06em] underline-offset-[0.12em]">
          {t(p.title)}
        </TransitionLink>
      </h2>
      <p className="mt-4 max-w-[44ch] text-[1.15em]">{t(p.summary)}</p>
      <p className="mt-3 font-display text-base font-medium opacity-80">
        {p.year.length ? <>{t(p.year)} · </> : null}
        {p.tech.map((x, i) => (i ? [', ', t(x)] : t(x)))}
      </p>
      <p className="mt-6">
        <TransitionLink
          href={`/work/${p.slug}`}
          variant={p.reveal}
          label={p.title}
          className="link-sweep inline-block pb-0.5 font-display text-lg font-semibold"
        >
          {open}
        </TransitionLink>
      </p>
    </div>
  );
}

/** One project on the Work page. The four layouts differ on purpose, so the page never falls into a repeating grid. */
export function ProjectPanel({ p, index, open }: { p: Project; index: number; open: string }) {
  const sheet = SHEET_FOR_TONE[p.tone];
  const layout = index % 4;
  return (
    <Sheet tone={sheet} avatar="default" className="overflow-hidden">
      <Container className="xl:max-w-[66rem]">
        {layout === 0 && (
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <ProjectReveal variant={p.reveal} className="lg:col-span-8">
              <ProjectVisual p={p} className="aspect-[16/11]" />
            </ProjectReveal>
            <div className="lg:col-span-4 lg:-ml-16 lg:pb-8">
              <Words p={p} open={open} big={false} />
            </div>
          </div>
        )}
        {layout === 1 && (
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <Words p={p} open={open} />
            </div>
            <ProjectReveal variant={p.reveal} className="order-1 lg:order-2 lg:col-span-6">
              <ProjectVisual p={p} className="aspect-[4/5] lg:rotate-[1.5deg]" />
            </ProjectReveal>
          </div>
        )}
        {layout === 2 && (
          <div className="space-y-10">
            <ProjectReveal variant={p.reveal}>
              <ProjectVisual p={p} className="aspect-[4/3] md:aspect-[21/10]" />
            </ProjectReveal>
            <div className="max-w-3xl lg:ml-auto">
              <Words p={p} open={open} />
            </div>
          </div>
        )}
        {layout === 3 && (
          <div className="mx-auto max-w-3xl space-y-10 text-center [&_p]:mx-auto">
            <ProjectReveal variant={p.reveal}>
              <ProjectVisual p={p} className="mx-auto aspect-square max-w-xl" />
            </ProjectReveal>
            <Words p={p} open={open} />
          </div>
        )}
      </Container>
    </Sheet>
  );
}

export const nextProject = (slug: string) => {
  const i = projects.findIndex((x) => x.slug === slug);
  return projects[(i + 1) % projects.length]!;
};
