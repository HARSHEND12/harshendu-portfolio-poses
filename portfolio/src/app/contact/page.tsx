import type { Metadata } from 'next';
import { ContactPanel } from '@/components/ContactPanel';
import { Container, Sheet } from '@/components/ui';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${site.name}, ${site.role}.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const c = site.contact;
  return (
    <Sheet tone="lilac" avatar="right" first labelledBy="contact-title" className="min-h-[100svh]">
      <Container className="pt-32 md:pt-44 xl:pr-[26vw]">
        <h1 id="contact-title" className="font-display text-[clamp(4rem,15vw,11rem)] font-extrabold leading-[0.82] tracking-[-0.03em] text-plum [font-stretch:75%]">
          {c.heading}
        </h1>
        <p className="mb-14 mt-8 max-w-[42ch] text-[1.15em]">{c.lead}</p>
        <ContactPanel />
      </Container>
    </Sheet>
  );
}
