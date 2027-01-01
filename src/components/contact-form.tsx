import { useState, type FormEvent } from 'react';
import { Icon } from './icons';
import { SERVICE_OPTIONS } from '../lib/content';

const EMPTY = { name: '', phone: '', email: '', service: '', message: '' };

const field =
  'w-full rounded-none border-0 border-b border-rule bg-transparent px-0 py-2.5 font-sans text-[17px] text-offwhite outline-none transition-colors focus:border-a1red';
const label = 'flex flex-col gap-2 text-[13px] text-muted';

/**
 * Quote request form. NOTE: like the design prototype, submitting only shows
 * the confirmation — it is not yet connected to an email or CRM endpoint.
 */
export function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-2" role="status">
        <div className="mb-6 text-a1red"><Icon name="quote" size="service" /></div>
        <h3 className="m-0 font-display text-[clamp(2.25rem,10vw,3rem)] font-black uppercase leading-[0.95] text-white lg:text-[clamp(2.25rem,4vw,3rem)]">
          Request received.
        </h3>
        <p className="m-0 mt-4 max-w-[460px] text-base leading-relaxed text-muted">
          Your request is with the owner-operator. We'll call or text you back with a written quote before any work is scheduled.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY);
            setSubmitted(false);
          }}
          className="mt-7 cursor-pointer border-0 border-b-2 border-a1red bg-transparent px-0 pb-1.5 font-display text-[15px] font-bold tracking-[0.12em] text-offwhite"
        >
          SEND ANOTHER REQUEST
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-7">
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <label className={label}>
          Name or company *
          <input type="text" name="name" autoComplete="name" required placeholder="John Doe" value={form.name} onChange={set('name')} className={field} />
        </label>
        <label className={label}>
          Phone *
          <input type="tel" name="phone" autoComplete="tel" inputMode="tel" required placeholder="(727) 000-0000" value={form.phone} onChange={set('phone')} className={field} />
        </label>
      </div>
      <label className={label}>
        Email *
        <input type="email" name="email" autoComplete="email" required placeholder="contact@company.com" value={form.email} onChange={set('email')} className={field} />
      </label>
      <label className={label}>
        Service *
        <select name="service" required value={form.service} onChange={set('service')} className={field + ' bg-carbon'}>
          <option value="" disabled>Select a service…</option>
          {SERVICE_OPTIONS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className={label}>
        Job scope &amp; location *
        <textarea
          name="message"
          rows={4}
          required
          placeholder="Debris type, rough volume, city or address, and when you need it."
          value={form.message}
          onChange={set('message')}
          className={field + ' resize-y leading-normal'}
        />
      </label>
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
        <button
          type="submit"
          className="inline-flex h-14 cursor-pointer items-center justify-center gap-3.5 border-0 bg-a1red px-8 font-display text-[15px] font-extrabold tracking-[0.14em] text-white transition-colors hover:bg-a1red-bright"
        >
          SEND QUOTE REQUEST
          <Icon name="arrow" />
        </button>
        <span className="text-[13px] text-dim">Goes straight to the owner-operator. Written price before any work starts.</span>
      </div>
    </form>
  );
}
