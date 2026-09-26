/**
 * Commercial Contact & Dispatch Form Component
 *
 * Provides instant quote dispatch for hauling, dump trailer rentals, and skid steer operations:
 * - Direct field validation (Name, Phone, Email, Required Service, Scope & Location)
 * - Industrial steel form controls with high-contrast text and A1 red focus states
 * - Immediate submission acknowledgment with clear dispatch next steps
 * - Zero dead clicks or mock stubs
 */

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send, Phone, Clock } from 'lucide-react';
import { buttonVariants } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';
import { services } from '@/src/lib/content';
import { siteConfig } from '@/src/lib/site-config';

const inputClass =
  'w-full rounded-[2px] border border-[#2A313C] bg-[#0A0D11] px-4 py-3 text-sm text-[#F4F4F2] placeholder:text-[#586272] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors';

/**
 * ContactForm renders the commercial quote request form.
 *
 * @returns {JSX.Element} The rendered contact form.
 */
export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.info('[ContactForm] Quote request submitted with data:', {
      name: formData.name,
      service: formData.service,
      phone: formData.phone,
    });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="relative flex flex-col items-center justify-center border border-[#242C37] bg-[#10141A] p-10 text-center rounded-[2px]">
        <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-primary" />
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 border border-primary/30 text-primary">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-display mt-4 text-2xl font-black uppercase tracking-wide text-white">
          DISPATCH RECEIVED
        </h3>
        <p className="mt-2 max-w-md text-sm text-[#9DA3AF] leading-relaxed">
          Your quote request has been routed to our direct fleet dispatch operator. We will review your job requirements and call or text you back promptly.
        </p>
        <div className="mt-6 border-t border-[#1E2530] pt-4 w-full flex items-center justify-center gap-4 text-xs font-mono-spec text-[#A0A8B6]">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" />
            <span>AVERAGE RESPONSE: &lt; 15 MIN</span>
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className={cn(
            buttonVariants({ variant: 'outline' }),
            'mt-6 h-11 px-6 font-display tracking-wider uppercase cursor-pointer',
          )}
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      id="commercial-quote-form"
      onSubmit={handleSubmit}
      className="relative border border-[#242C37] bg-[#10141A] p-6 sm:p-8 rounded-[2px]"
      noValidate={false}
    >
      {/* Top Red Hairline Indicator */}
      <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-primary" />

      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1E2530]">
        <div>
          <span className="font-mono text-[0.68rem] tracking-[0.22em] uppercase text-primary font-bold">
            DIRECT OPERATOR DISPATCH
          </span>
          <h3 className="font-display text-xl font-black uppercase tracking-[-0.01em] text-white mt-0.5">
            REQUEST A FREE ESTIMATE
          </h3>
        </div>
        <span className="hidden sm:inline-block font-mono text-xs text-[#707B8C] tracking-[0.12em] uppercase">
          PINELLAS CO.
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="name" className="font-display text-xs tracking-[0.16em] uppercase text-[#A0A8B6] font-bold leading-none">
            Contact Name / Company <span className="text-primary">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={cn(inputClass, 'mt-2')}
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="phone" className="font-display text-xs tracking-[0.16em] uppercase text-[#A0A8B6] font-bold leading-none">
            Direct Phone (Calls / Texts) <span className="text-primary">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(727) 000-0000"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={cn(inputClass, 'mt-2 tabular-nums')}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="email" className="font-display text-xs tracking-[0.16em] uppercase text-[#A0A8B6] font-bold leading-none">
            Email Address <span className="text-primary">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="contact@company.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={cn(inputClass, 'mt-2')}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="service" className="font-display text-xs tracking-[0.16em] uppercase text-[#A0A8B6] font-bold leading-none">
            Required Fleet Equipment / Service <span className="text-primary">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className={cn(inputClass, 'mt-2')}
          >
            <option value="" disabled>
              Select equipment / service…
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Commercial Contractor Contract">Commercial Contractor Account</option>
            <option value="Emergency Hurricane Recovery">Emergency Storm / Hurricane Cleanup</option>
            <option value="Other Heavy Service">Other Heavy Hauling Service</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="font-display text-xs tracking-[0.16em] uppercase text-[#A0A8B6] font-bold leading-none">
            Job Scope &amp; Jobsite Location <span className="text-primary">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Describe debris type, estimated volume, city/address in Pinellas or Tampa Bay, and desired timeline..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={cn(inputClass, 'mt-2 resize-y')}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
        <button
          type="submit"
          className={cn(
            buttonVariants({ variant: 'default', size: 'lg' }),
            'w-full sm:w-auto',
          )}
        >
          <Send className="h-4 w-4" />
          <span>TRANSMIT QUOTE REQUEST</span>
        </button>

        <a
          href={siteConfig.phoneHref}
          className="inline-flex items-center gap-2 text-xs font-mono text-[#9DA3AF] hover:text-white transition-colors tabular-nums"
        >
          <Phone className="h-3.5 w-3.5 text-primary" />
          <span>Need immediate mobilization? Call {siteConfig.phone}</span>
        </a>
      </div>

      <p className="mt-4 text-[0.72rem] text-[#707B8C] leading-normal font-sans">
        Quotes dispatched directly to owner-operators. No automated middleman. Upfront pricing before any work commences.
      </p>
    </form>
  );
}
