'use client';

import { useEffect } from 'react';
import { site } from '@/content/site';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="flex min-h-[100svh] flex-col items-start justify-center bg-paper px-5 py-32 md:px-16" role="alert">
      <h1 className="font-display text-[clamp(2.8rem,9vw,7rem)] font-extrabold leading-[0.9] tracking-tight text-plum [font-stretch:78%]">
        {site.error.heading}
      </h1>
      <p className="mt-6 max-w-[44ch]">{site.error.body}</p>
      <button type="button" onClick={reset} className="btn btn-primary mt-8">
        {site.error.cta}
      </button>
    </section>
  );
}
