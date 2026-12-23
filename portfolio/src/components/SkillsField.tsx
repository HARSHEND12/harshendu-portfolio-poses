import { t } from '@/lib/utils';

/** Skills as plain big words, all the same size: no bars, no scores, no ranking I can't back up. */
export function SkillsField({ skills }: { skills: string[] }) {
  return (
    <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-3 md:gap-x-10 md:gap-y-5">
      {skills.map((s, i) => (
        <li
          key={`${s}-${i}`}
          className="font-display text-[clamp(1.9rem,5vw,3.6rem)] font-bold leading-none tracking-tight [font-stretch:85%]"
        >
          {t(s)}
        </li>
      ))}
    </ul>
  );
}
