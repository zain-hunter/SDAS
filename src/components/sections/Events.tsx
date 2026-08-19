import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';
import { EVENTS } from '@/data/events';

export function Events() {
  const featured = EVENTS.filter((e) => e.featured);
  const upcoming = EVENTS.filter((e) => !e.featured);

  return (
    <Section id="events" className="py-24 sm:py-28 lg:py-32">
      <Reveal>
        <SectionHeader
          eyebrow="Events & Department Highlights"
          title="The moments that bring the SDAS community together"
          description="Workshops, seminars, competitions, and celebrations — the rhythm of department life."
        />
      </Reveal>

      {/* Featured */}
      {featured.length > 0 && (
        <div className="mt-12">
          <Reveal>
            <h3 className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[rgb(var(--text-faint))]">
              <span className="h-px w-6 bg-brand-500" />
              Featured Events
            </h3>
          </Reveal>
          <div className="grid gap-4 lg:grid-cols-2">
            {featured.map((ev, i) => (
              <Reveal key={ev.id} delay={i * 100}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-[rgb(var(--border))] glass p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-brand">
                  {ev.image && <img src={ev.image} alt="" loading="lazy" decoding="async" className="mb-6 h-48 w-full rounded-2xl object-cover" />}
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-brand-600/15 blur-3xl" />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-600/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-brand-600 dark:text-brand-300">
                        <Calendar className="h-3 w-3" />
                        {ev.category}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[rgb(var(--text-faint))]">{ev.date}</span>
                    </div>
                    <h4 className="mt-5 font-display text-xl font-semibold text-[rgb(var(--text))] sm:text-2xl">{ev.title}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--text-muted))]">{ev.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming / archive */}
      {upcoming.length > 0 && (
        <div className="mt-10">
          <Reveal>
            <h3 className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[rgb(var(--text-faint))]">
              <span className="h-px w-6 bg-gold-500" />
              Upcoming Events
            </h3>
          </Reveal>
          <div className="grid gap-4 lg:grid-cols-2">
            {upcoming.map((ev, i) => (
              <Reveal key={ev.id} delay={i * 100}>
                <article className="group flex h-full items-start gap-5 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/40 p-6 transition-all duration-300 hover:border-brand-500/30">
                  {ev.image && <img src={ev.image} alt="" loading="lazy" decoding="async" className="h-24 w-28 shrink-0 rounded-xl object-cover" />}
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-600 dark:text-gold-300 ring-1 ring-inset ring-gold-400/20">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <span className="rounded-full border border-gold-400/30 bg-gold-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gold-600 dark:text-gold-300">
                      {ev.category}
                    </span>
                    <h4 className="mt-3 font-display text-base font-semibold text-[rgb(var(--text))]">{ev.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-muted))]">{ev.description}</p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[rgb(var(--text-faint))] transition-all group-hover:text-brand-500 group-hover:translate-x-1" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}
