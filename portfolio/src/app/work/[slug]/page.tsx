import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectVisual, nextProject } from '@/components/ProjectPanel';
import { ProjectReveal } from '@/components/ProjectReveal';
import { TransitionLink } from '@/components/TransitionProvider';
import { ButtonLink, Container, Sheet } from '@/components/ui';
import { SHEET_FOR_TONE, getProject, projects, site } from '@/content/site';
import { t } from '@/lib/utils';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} · ${site.name}`, description: p.summary, url: `/work/${p.slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const c = site.project;
  const next = nextProject(p.slug);
  const sheet = SHEET_FOR_TONE[p.tone];

  return (
    <>
      <Sheet tone={sheet} avatar="default" first labelledBy="project-title" className="pb-20 md:pb-28">
        <Container className="pt-32 md:pt-40 xl:max-w-[66rem]">
          <p>
            <TransitionLink href="/work" className="link-sweep font-display text-lg font-semibold">
              {c.back}
            </TransitionLink>
          </p>
          <h1
            id="project-title"
            className="mt-6 font-display text-[clamp(3rem,10vw,8.5rem)] font-extrabold leading-[0.86] tracking-[-0.025em] [font-stretch:76%]"
          >
            {t(p.title)}
          </h1>
          <p className="mt-6 max-w-[44ch] text-[1.15em]">{t(p.summary)}</p>
          <p className="mt-3 font-display font-semibold">{t(p.year)}</p>
          <ProjectReveal variant={p.reveal} className="mt-12">
            <ProjectVisual p={p} className="aspect-[4/3] md:aspect-[16/9]" />
          </ProjectReveal>
        </Container>
      </Sheet>

      <Sheet tone="paper" avatar="default" labelledBy="problem-title">
        <Container className="xl:max-w-[66rem]">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="problem-title" className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-none tracking-tight text-plum [font-stretch:80%]">
                {c.problemHeading}
              </h2>
            </div>
            <p className="max-w-[60ch] lg:col-span-7">{t(p.problem)}</p>

            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-none tracking-tight text-plum [font-stretch:80%]">
                {c.didHeading}
              </h2>
            </div>
            <p className="max-w-[60ch] lg:col-span-7">{t(p.whatIDid)}</p>

            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-none tracking-tight text-plum [font-stretch:80%]">
                {c.techHeading}
              </h2>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display text-[clamp(1.5rem,3vw,2.2rem)] font-bold leading-tight lg:col-span-7">
              {p.tech.map((x, i) => (
                <li key={`${x}-${i}`}>{t(x)}</li>
              ))}
            </ul>

            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-none tracking-tight text-plum [font-stretch:80%]">
                {c.linksHeading}
              </h2>
            </div>
            <div className="flex flex-wrap gap-4 lg:col-span-7">
              <ButtonLink href={p.liveUrl}>{c.live}</ButtonLink>
              <ButtonLink href={p.githubUrl} variant="ghost">
                {c.code}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Sheet>

      <Sheet tone={SHEET_FOR_TONE[next.tone]} avatar="default" labelledBy="next-title" className="pb-28 md:pb-40">
        <Container className="xl:max-w-[66rem]">
          <p id="next-title" className="font-display text-lg font-semibold">
            {c.next}
          </p>
          <TransitionLink
            href={`/work/${next.slug}`}
            variant={next.reveal}
            label={next.title}
            className="link-sweep mt-3 inline-block font-display text-[clamp(2.6rem,8vw,6.5rem)] font-extrabold leading-[0.92] tracking-tight [font-stretch:78%]"
          >
            {t(next.title)}
          </TransitionLink>
        </Container>
      </Sheet>
    </>
  );
}
