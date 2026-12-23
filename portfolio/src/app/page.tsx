import type { Metadata } from 'next';
import { Container, ButtonLink, Sheet } from '@/components/ui';
import { SkillsField } from '@/components/SkillsField';
import { WorkIndex } from '@/components/WorkIndex';
import { BuildScene } from '@/components/BuildScene';
import { FloatingIcons } from '@/components/FloatingIcons';
import { WaveMarquee } from '@/components/WaveMarquee';
import { site } from '@/content/site';
import { t } from '@/lib/utils';

export const metadata: Metadata = {
  title: { absolute: `${site.name} · ${site.role}` },
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const h = site.home;
  return (
    <>
      {/* 1. Hero. On big screens I stand on the right; on phones I stand under my name. */}
      <Sheet tone="paper" avatar="hero" first labelledBy="hero-title" className="min-h-[100svh] overflow-hidden pb-10 md:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(60% 55% at 78% 78%, rgba(198,255,61,0.16), rgba(198,255,61,0) 70%)' }}
        />
        <FloatingIcons items={[
          { name: 'code', className: 'right-[6%] top-[13%] w-12 md:w-32' },
          { name: 'star', className: 'hidden md:block left-[52%] top-[11%] w-12 md:w-20', delay: 2 },
          { name: 'bolt', className: 'right-[4%] bottom-[22%] w-10 md:w-16', delay: 4 },
        ]} />
        <Container className="relative pt-28 md:pt-36">
          <p className="mb-6 font-display text-xl font-bold">{site.name} <span className="font-normal opacity-60">{site.role}</span></p>
          <h1 id="hero-title" className="font-display text-[clamp(3rem,9vw,8.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em] [font-stretch:80%]">
            Curious mind.<br />
            <span className="pl-[0.8em]">Real code.</span><br />
            Still shipping<span className="text-plum">.</span>
          </h1>
          <p className="mt-5 hidden max-w-[34ch] text-[1.1em] sm:block">{h.lead}</p>
          <p className="mt-3 hidden max-w-[34ch] sm:block">{t(h.leadExtra)}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/work">{h.ctaWork}</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              {h.ctaContact}
            </ButtonLink>
          </div>
        </Container>
      </Sheet>

      <WaveMarquee />
      <BuildScene />

      {/* 2. Story */}
      <Sheet tone="plum" avatar="left" id="story" labelledBy="story-title">
        <Container className="xl:pl-[28vw]">
          <h2 id="story-title" className="font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tight [font-stretch:80%]">
            {h.storyHeading}
          </h2>
          <div className="mt-8 max-w-[34ch] space-y-5 font-body text-[clamp(1.5rem,3.2vw,2.35rem)] leading-[1.35]">
            {site.story.short.map((line, i) => (
              <p key={i}>{t(line)}</p>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href="/about" variant="light">
              {h.storyMore}
            </ButtonLink>
          </div>
        </Container>
      </Sheet>

      {/* 3. Work */}
      <Sheet tone="lilac" avatar="right" id="work" labelledBy="work-title">
        <Container className="xl:pr-[26vw]">
          <h2 id="work-title" className="font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tight text-plum [font-stretch:80%]">
            {h.workHeading}
          </h2>
          <p className="mt-5 max-w-[42ch]">{h.workLead}</p>
          <div className="mt-10">
            <WorkIndex />
          </div>
          <div className="mt-10">
            <ButtonLink href="/work">{h.workAll}</ButtonLink>
          </div>
        </Container>
      </Sheet>

      {/* 4. Skills */}
      <Sheet tone="paper" avatar="left" id="skills" labelledBy="skills-title">
        <Container className="xl:pl-[28vw]">
          <h2 id="skills-title" className="font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tight text-plum [font-stretch:80%]">
            {h.skillsHeading}
          </h2>
          <p className="mt-5 mb-10 max-w-[42ch]">{h.skillsLead}</p>
          <SkillsField skills={site.skills} />
        </Container>
      </Sheet>

      {/* 5. Closing: I peek up from the bottom. */}
      <Sheet tone="plum" avatar="peek" id="hello" labelledBy="hello-title" className="pb-32 md:pb-40">
        <Container className="text-center">
          <h2 id="hello-title" className="mx-auto max-w-[20ch] font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[0.94] tracking-tight [font-stretch:78%]">
            {h.closingHeading}
          </h2>
          <p className="mx-auto mt-6 max-w-[38ch]">{h.closingLead}</p>
          <div className="mt-8">
            <ButtonLink href="/contact" variant="light">
              {h.closingCta}
            </ButtonLink>
          </div>
        </Container>
      </Sheet>
    </>
  );
}
