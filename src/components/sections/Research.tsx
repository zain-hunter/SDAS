import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';
import { RESEARCH_AREAS, RESEARCH_FILTERS, type ResearchGroup } from '@/data/research';

export function Research() {
  const [filter, setFilter] = useState<'All' | ResearchGroup>('All');
  const visible = filter === 'All' ? RESEARCH_AREAS : RESEARCH_AREAS.filter((a) => a.group === filter);

  return (
    <Section id="research" className="py-24 sm:py-28 lg:py-32">
      <Reveal>
        <SectionHeader
          eyebrow="Research & Innovation"
          title="Sixteen active research areas"
          description="Spanning the full spectrum of statistics, data science, and artificial intelligence — from foundational theory to applied intelligent systems."
        />
      </Reveal>

      <Reveal delay={100} className="mt-8">
        <div className="flex flex-wrap gap-2">
          {RESEARCH_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-brand-700 text-white'
                  : 'border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/40 text-[rgb(var(--text-muted))] hover:border-brand-500/40 hover:text-[rgb(var(--text))]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((area, i) => (
          <Reveal key={area.id} delay={(i % 3) * 70}>
            <article
              data-cursor="hover"
              className="group relative h-full overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-brand"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600/15 to-brand-600/5 text-brand-600 dark:text-brand-300 ring-1 ring-inset ring-brand-500/20 transition-transform group-hover:scale-110">
                  <area.icon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[rgb(var(--text-faint))] transition-all group-hover:text-brand-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-[rgb(var(--text))]">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-muted))]">{area.text}</p>
              <span className="mt-3 inline-block rounded-md bg-[rgb(var(--surface-2))]/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[rgb(var(--text-faint))]">
                {area.group}
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
