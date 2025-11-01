'use client';

import { FormEvent, useState } from 'react';
import clsx from 'clsx';

export default function Newsletter() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = data.get('email')?.toString() ?? '';
    if (!email || !email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('success');
    form.reset();
  };

  return (
    <section className="bg-slate-900 py-24" id="atelier">
      <div className="mx-auto max-w-5xl px-6 text-center text-brand-light">
        <span className="pill mx-auto bg-white/10 text-brand-light">Atelier Invitations</span>
        <h2 className="mt-6 font-display text-4xl">Join the circle of light</h2>
        <p className="mt-4 text-sm leading-7 text-brand-light/70">
          Be the first to know about limited releases, olfactory salons, and bespoke ateliers with
          our master perfumers.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex max-w-xl flex-col gap-4 text-left sm:flex-row"
        >
          <input
            className={clsx(
              'flex-1 rounded-full border px-6 py-4 text-sm text-slate-900 outline-none transition',
              status === 'error' ? 'border-red-500' : 'border-transparent'
            )}
            type="email"
            name="email"
            placeholder="Email for atelier invitations"
            required
          />
          <button type="submit" className="btn-primary bg-brand-light text-slate-900">
            Request invite
          </button>
        </form>
        <p
          className={clsx(
            'mt-4 text-xs font-semibold uppercase tracking-[0.2em]',
            status === 'success'
              ? 'text-brand-light'
              : status === 'error'
                ? 'text-red-400'
                : 'text-brand-light/40'
          )}
        >
          {status === 'success'
            ? 'Merci — your invitation will arrive shortly.'
            : status === 'error'
              ? 'Please provide a valid email address.'
              : 'We honour your privacy and never share your details.'}
        </p>
      </div>
    </section>
  );
}
