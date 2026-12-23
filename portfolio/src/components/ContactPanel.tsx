'use client';

import { useRef, useState, type FormEvent } from 'react';
import { isTodo, site } from '@/content/site';
import { t } from '@/lib/utils';
import { Magnetic } from './Magnetic';
import { ButtonLink } from './ui';

const MAX_NAME = 80;
const MAX_MESSAGE = 1500;

/** No server needed: the form builds a ready-to-send email in the visitor's own mail app. */
export function ContactPanel() {
  const c = site.contact;
  const hasEmail = !isTodo(c.email);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const statusTimer = useRef<number | undefined>(undefined);

  const say = (text: string) => {
    setStatus(text);
    window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setStatus(''), 3500);
  };

  const copy = async () => {
    if (!hasEmail) return say(c.notSet);
    try {
      await navigator.clipboard.writeText(c.email);
      say(c.copied);
    } catch {
      say(c.email);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!hasEmail) return say(c.notSet);
    const body = `${message.trim()}\n\n${name.trim() ? `From ${name.trim()}` : ''}`.trim();
    window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(`Hello from ${name.trim() || 'your portfolio'}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="space-y-12">
      <div>
        {hasEmail ? (
          <Magnetic strength={0.12}>
            <a
              href={`mailto:${c.email}`}
              className="link-sweep inline-block break-all font-display text-[clamp(1.7rem,5.4vw,4.2rem)] font-extrabold leading-[1.05] tracking-tight [font-stretch:85%]"
            >
              {c.email}
            </a>
          </Magnetic>
        ) : (
          <p className="font-display text-[clamp(1.7rem,5.4vw,4.2rem)] font-extrabold leading-[1.05] tracking-tight [font-stretch:85%]">
            {t(c.email)}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="button" onClick={copy} className="btn btn-ghost">
            {c.copy}
          </button>
          <span role="status" aria-live="polite" className="min-h-6 font-display font-semibold">
            {status}
          </span>
        </div>
      </div>

      <form onSubmit={submit} className="max-w-xl space-y-5" noValidate>
        <div>
          <label htmlFor="name" className="mb-2 block font-display font-semibold">
            {c.formName}
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={MAX_NAME}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-2xl border-2 border-current/30 bg-transparent px-5 py-3.5 outline-none transition-colors focus:border-current"
          />
        </div>
        <div>
          <label htmlFor="message" className="mb-2 block font-display font-semibold">
            {c.formMessage}
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            maxLength={MAX_MESSAGE}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full resize-y rounded-2xl border-2 border-current/30 bg-transparent px-5 py-3.5 outline-none transition-colors focus:border-current"
          />
          <p className="mt-1 text-sm opacity-70">
            {message.length}/{MAX_MESSAGE}
          </p>
        </div>
        <Magnetic>
          <button type="submit" disabled={!message.trim()} className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50">
            {c.formSend}
          </button>
        </Magnetic>
        {!hasEmail && <p className="text-sm">{t(c.notSet)}</p>}
      </form>

      <div className="flex flex-wrap gap-4">
        <ButtonLink href={c.github} variant="ghost">
          GitHub
        </ButtonLink>
        <ButtonLink href={c.linkedin} variant="ghost">
          LinkedIn
        </ButtonLink>
      </div>
    </div>
  );
}
