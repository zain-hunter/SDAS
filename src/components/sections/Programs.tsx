import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';
import { PROGRAMS, type Program } from '@/data/programs';

export function Programs() {
  const [active, setActive] = useState<Program>(PROGRAMS[0]);

  return (
    <Section id="programs" className="py-24 sm:py-28 lg:py-32">
      <Reveal>
        <SectionHeader
          eyebrow="Academic Programs"
          title="Three pathways into data, analytics & AI"
          description="From a first degree to a doctorate — each program builds on statistical foundations while opening into analytics, computing, and artificial intelligence."
        />
      </Reveal>

      {/* Program cards */}
      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {PROGRAMS.map((p, i) => (
          <Reveal key={p.id} delay={i * 90}>
            <article
              data-cursor="hover"
              onMouseEnter={() => setActive(p)}
              className={`group relative h-full overflow-hidden rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 ${
                active.id === p.id
                  ? 'border-brand-500/50 bg-brand-600/5 shadow-brand'
                  : 'border-[rgb(var(--border))] bg-[rgb(var(--surface))]/40 hover:border-brand-500/30'
              }`}
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-600/10 blur-2xl" />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-700 font-display text-lg font-bold text-white shadow-brand">
                  {p.degree}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-[rgb(var(--text))]">{p.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-brand-600 dark:text-brand-300">{p.level} · {p.duration}</p>
                <p className="mt-4 text-sm leading-relaxed text-[rgb(var(--text-muted))]">{p.focus}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.highlights.slice(0, 4).map((h) => (
                    <span key={h} className="rounded-md bg-[rgb(var(--surface-2))]/60 px-2 py-1 text-[11px] text-[rgb(var(--text-muted))]">
                      {h}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <button type="button" className="rounded-full bg-brand-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-600">
                    Explore Program
                  </button>
                  <button type="button" className="rounded-full border border-[rgb(var(--border-strong))] px-4 py-2 text-xs font-semibold text-[rgb(var(--text))] transition-colors hover:border-brand-500/40">
                    View Curriculum
                  </button>
                  <button type="button" className="rounded-full border border-[rgb(var(--border-strong))] px-4 py-2 text-xs font-semibold text-[rgb(var(--text))] transition-colors hover:border-brand-500/40">
                    Admission Info
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Program comparison flow */}
      <Reveal delay={150} className="mt-10">
        <div className="rounded-3xl border border-[rgb(var(--border))] glass p-8 sm:p-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">Program Journey Comparison</span>
          <div className="mt-6 flex flex-col gap-4">
            {PROGRAMS.map((p) => (
              <div key={p.id} className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-700 font-display text-sm font-bold text-white">
                  {p.short}
                </span>
                <div className="flex flex-1 flex-wrap items-center gap-2">
                  {p.journey.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface-2))]/50 px-3 py-1.5 text-xs font-medium text-[rgb(var(--text))]">
                        {step}
                      </span>
                      {i < p.journey.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-brand-500/60" />}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
