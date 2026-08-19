import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';
import { WHY_SDAS } from '@/data/features';

export function WhySdas() {
  return (
    <Section className="py-24 sm:py-28 lg:py-32">
      <Reveal>
        <SectionHeader
          eyebrow="Why SDAS?"
          title="Built for the full data ecosystem"
          description="SDAS does not teach only one layer of the data ecosystem — it connects them all, from statistical foundations to deployed intelligent systems."
        />
      </Reveal>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {WHY_SDAS.map((item, i) => (
          <Reveal key={item.title} delay={(i % 3) * 80}>
            <article
              data-cursor="hover"
              className="group relative h-full overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-brand"
            >
              <span className="absolute right-5 top-5 font-mono text-xs text-[rgb(var(--text-faint))] transition-colors group-hover:text-brand-500/60">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600/15 to-brand-600/5 text-brand-600 dark:text-brand-300 ring-1 ring-inset ring-brand-500/20 transition-transform group-hover:scale-110">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 pr-8 font-display text-base font-semibold text-[rgb(var(--text))]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-muted))]">{item.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
