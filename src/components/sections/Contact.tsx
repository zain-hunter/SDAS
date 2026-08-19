import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Building2, MessageCircle } from 'lucide-react';
import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';
import { CONTACT, WHATSAPP_NUMBER } from '@/data/department';

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Section id="contact" className="py-24 sm:py-28 lg:py-32">
      <Reveal>
        <SectionHeader
          eyebrow="Contact the Department"
          title="Reach out for admissions, research, or any question"
          description="For admissions inquiries, research collaboration, or anything about SDAS programs and activities."
        />
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Info */}
        <div className="lg:col-span-5">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-3xl border border-[rgb(var(--border))] glass p-8">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-600/15 blur-3xl" />
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600/15 text-brand-600 dark:text-brand-300 ring-1 ring-inset ring-brand-500/20">
                <Building2 className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-[rgb(var(--text))]">Department</h3>
              <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-muted))]">
                Department of Statistics &amp; Data Analytical Sciences<br />
                Air University — E-9 Campus, Islamabad, Pakistan
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <a href={`tel:${CONTACT.phoneIntl}`} className="group flex items-center gap-4 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/50 p-4 transition-colors hover:border-brand-500/30">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/10 text-brand-600 dark:text-brand-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[rgb(var(--text-faint))]">Phone</div>
                    <div className="text-sm font-medium text-[rgb(var(--text))] group-hover:text-brand-600">{CONTACT.phone}</div>
                  </div>
                </a>
                <a href={`mailto:${CONTACT.email}`} className="group flex items-center gap-4 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/50 p-4 transition-colors hover:border-brand-500/30">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/10 text-brand-600 dark:text-brand-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[rgb(var(--text-faint))]">Email</div>
                    <div className="text-sm font-medium text-[rgb(var(--text))] group-hover:text-brand-600">{CONTACT.email}</div>
                  </div>
                </a>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/50 p-4 transition-colors hover:border-green-500/30">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10 text-green-600">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[rgb(var(--text-faint))]">WhatsApp</div>
                    <div className="text-sm font-medium text-[rgb(var(--text))] group-hover:text-green-600">{CONTACT.phone}</div>
                  </div>
                </a>
                <div className="flex items-center gap-4 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/50 p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/10 text-brand-600 dark:text-brand-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[rgb(var(--text-faint))]">Address</div>
                    <div className="text-sm font-medium text-[rgb(var(--text))]">{CONTACT.address}</div>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="mt-6 flex gap-2">
                {[
                  { label: 'Instagram', href: CONTACT.social.instagram },
                  { label: 'LinkedIn', href: CONTACT.social.linkedin },
                  { label: 'Facebook', href: CONTACT.social.facebook },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/50 px-4 py-2 text-xs font-medium text-[rgb(var(--text-muted))] transition-colors hover:border-brand-500/40 hover:text-brand-600">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <Reveal delay={120}>
            <form onSubmit={onSubmit} className="relative h-full overflow-hidden rounded-3xl border border-[rgb(var(--border))] glass p-8 sm:p-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">Send a message</span>
              <p className="mt-2 text-sm text-[rgb(var(--text-muted))]">Fill out the form and we'll get back to you as soon as possible.</p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" placeholder="Your name" />
                <Field label="Email" name="email" type="email" placeholder="you@example.com" />
                <Field label="Subject" name="subject" placeholder="Admissions inquiry" className="sm:col-span-2" />
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[rgb(var(--text-faint))]">Message</label>
                  <textarea id="message" name="message" rows={5} required placeholder="Tell us how we can help..." className="w-full resize-none rounded-xl border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/60 px-4 py-3 text-sm text-[rgb(var(--text))] placeholder-[rgb(var(--text-faint))] outline-none transition-colors focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20" />
                </div>
              </div>

              <button type="submit" disabled={sent} className={`mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                sent ? 'bg-brand-600/20 text-brand-600' : 'bg-brand-700 text-white shadow-brand hover:bg-brand-600'
              }`}>
                {sent ? (<><CheckCircle2 className="h-4 w-4" /> Message sent</>) : (<><Send className="h-4 w-4" /> Send message</>)}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function Field({ label, name, type = 'text', placeholder, className = '' }: { label: string; name: string; type?: string; placeholder?: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[rgb(var(--text-faint))]">{label}</label>
      <input id={name} name={name} type={type} required placeholder={placeholder} className="w-full rounded-xl border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/60 px-4 py-3 text-sm text-[rgb(var(--text))] placeholder-[rgb(var(--text-faint))] outline-none transition-colors focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20" />
    </div>
  );
}
