import { Section, Reveal, useCountUp } from '@/components/ui/Primitives';
import { STATS } from '@/data/achievements';

function StatCard({ icon: Icon, label, value, suffix, description }: (typeof STATS)[number]) {
  const { ref, value: count } = useCountUp(value);
  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl border border-[rgb(var(--border))] glass p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40"
    >
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-600/10 blur-2xl transition-all duration-500 group-hover:bg-brand-600/20" />
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600/10 text-brand-600 dark:text-brand-300 ring-1 ring-inset ring-brand-500/20">
        <Icon className="h-5 w-5" />
      </span>
      <div className="mt-5 font-display text-4xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-5xl">
        {value === 0 ? <span className="text-2xl text-[rgb(var(--text-faint))]">—</span> : <>{String(count).padStart(2, '0')}{suffix}</>}
      </div>
      <div className="mt-2 font-display text-sm font-semibold text-[rgb(var(--text))]">{label}</div>
      <p className="mt-1 text-xs text-[rgb(var(--text-faint))]">{description}</p>
    </div>
  );
}

export function Stats() {
  return (
    <Section className="py-12 sm:py-16">
      <Reveal>
        <div className="mb-10 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">At a glance</span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[rgb(var(--text))] sm:text-3xl">A department in motion</h2>
          </div>
          <p className="max-w-sm text-sm text-[rgb(var(--text-faint))]">
            Values shown as editable placeholders. Key figures will be updated as official department data becomes available.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 80}>
            <StatCard {...stat} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
