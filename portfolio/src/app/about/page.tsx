import type { Metadata } from 'next';
import { SkillsField } from '@/components/SkillsField';
import { Timeline } from '@/components/Timeline';
import { ButtonLink, Container, Sheet } from '@/components/ui';
import { site } from '@/content/site';
import { t } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name}, ${site.role}: my story, where I've worked and studied, and what I work with.`,
  alternates: { canonical: '/about' },
};

const H2 = 'font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tight [font-stretch:80%]';

export default function AboutPage() {
  const a = site.about;
  return (
    <>
      <Sheet tone="paper" avatar="right" first labelledBy="about-title" className="pb-24 md:pb-32">
        <Container className="pt-32 md:pt-44 xl:pr-[26vw]">
          <h1 id="about-title" className="font-display text-[clamp(4rem,15vw,11rem)] font-extrabold leading-[0.82] tracking-[-0.03em] text-plum [font-stretch:75%]">
            {a.heading}
          </h1>
          <p className="mt-8 max-w-[40ch] text-[1.15em]">{a.lead}</p>
          <div className="mt-12 max-w-[34em] space-y-6 text-[1.08em]">
            {site.story.long.map((para, i) => (
              <p key={i}>{t(para)}</p>
            ))}
          </div>
        </Container>
      </Sheet>

      <Sheet tone="lilac" avatar="left" labelledBy="exp-title">
        <Container className="xl:pl-[28vw]">
          <h2 id="exp-title" className={`${H2} text-plum`}>
            {a.experienceHeading}
          </h2>
          <div className="mt-12">
            <Timeline items={site.experience} />
          </div>
        </Container>
      </Sheet>

      <Sheet tone="paper" avatar="right" labelledBy="edu-title">
        <Container className="xl:pr-[26vw]">
          <h2 id="edu-title" className={`${H2} text-plum`}>
            {a.educationHeading}
          </h2>
          <div className="mt-12">
            <Timeline items={site.education} />
          </div>
        </Container>
      </Sheet>

      <Sheet tone="plum" avatar="left" labelledBy="skills-title">
        <Container className="xl:pl-[28vw]">
          <h2 id="skills-title" className={H2}>
            {a.skillsHeading}
          </h2>
          <div className="mt-10">
            <SkillsField skills={site.skills} />
          </div>
        </Container>
      </Sheet>

      <Sheet tone="paper" avatar="peek" labelledBy="about-cta" className="pb-32 md:pb-40">
        <Container className="text-center">
          <h2 id="about-cta" className={`${H2} mx-auto max-w-[18ch] text-plum`}>
            {a.closingHeading}
          </h2>
          <div className="mt-8">
            <ButtonLink href="/contact">{a.closingCta}</ButtonLink>
          </div>
        </Container>
      </Sheet>
    </>
  );
}
