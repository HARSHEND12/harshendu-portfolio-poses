import type { Metadata } from 'next';
import { ProjectPanel } from '@/components/ProjectPanel';
import { ButtonLink, Container, Sheet } from '@/components/ui';
import { projects, site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Work',
  description: `Projects by ${site.name}: the problem each one solves, what I did and what I used.`,
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  const w = site.work;
  return (
    <>
      <Sheet tone="paper" avatar="default" first labelledBy="work-title" className="pb-28 md:pb-36">
        <Container className="pt-32 md:pt-44 xl:max-w-[66rem]">
          <h1 id="work-title" className="font-display text-[clamp(4rem,15vw,11rem)] font-extrabold leading-[0.82] tracking-[-0.03em] text-plum [font-stretch:75%]">
            {w.heading}
          </h1>
          <p className="mt-8 max-w-[40ch] text-[1.15em]">{w.lead}</p>
        </Container>
      </Sheet>
      {projects.map((p, i) => (
        <ProjectPanel key={p.slug} p={p} index={i} open={w.open} />
      ))}
      <Sheet tone="plum" avatar="default" labelledBy="work-cta">
        <Container className="xl:max-w-[66rem]">
          <h2 id="work-cta" className="max-w-[16ch] font-display text-[clamp(2.6rem,7vw,5.5rem)] font-extrabold leading-[0.92] tracking-tight [font-stretch:80%]">
            {w.closingHeading}
          </h2>
          <div className="mt-8">
            <ButtonLink href="/contact" variant="light">
              {w.closingCta}
            </ButtonLink>
          </div>
        </Container>
      </Sheet>
    </>
  );
}
