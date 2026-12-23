import { ButtonLink, Sheet } from '@/components/ui';
import { site } from '@/content/site';

export default function NotFound() {
  return (
    <Sheet tone="lilac" avatar="right" first labelledBy="nf-title" className="flex min-h-[100svh] flex-col justify-center px-5 md:px-16 xl:pr-[26vw]">
      <h1 id="nf-title" className="font-display text-[clamp(3rem,10vw,8rem)] font-extrabold leading-[0.88] tracking-tight text-plum [font-stretch:76%]">
        {site.notFound.heading}
      </h1>
      <p className="mt-6 max-w-[44ch]">{site.notFound.body}</p>
      <div className="mt-8">
        <ButtonLink href="/">{site.notFound.cta}</ButtonLink>
      </div>
    </Sheet>
  );
}
