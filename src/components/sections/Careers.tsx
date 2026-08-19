import { Briefcase, Network } from 'lucide-react';
import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';
import { CAREERS } from '@/data/careers';

export function Careers() {
  return (
    <Section id="careers" className="py-24 sm:py-28 lg:py-32">
      <Reveal>
        <SectionHeader
          eyebrow="Where can SDAS take you?"
          title="One academic foundation. Multiple high-impact career pathways."
          description="Graduates pursue roles across data, analytics, AI, and research — in industry, academia, and beyond. Career outcomes depend on individual skills, experience, and market conditions."
        />
      </Reveal>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CAREERS.map((career, i) => (
          <Reveal key={career} delay={(i % 4) * 70}>
            <div
              data-cursor="hover"
              className="group flex h-full items-center gap-3 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-brand"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-600/10 text-brand-600 dark:text-brand-300 transition-colors group-hover:bg-brand-600/20">
                <Briefcase className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium leading-tight text-[rgb(var(--text))]">{career}</span>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200} className="mt-10">
        <div className="flex items-center gap-4 rounded-2xl border border-[rgb(var(--border))] glass p-6">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600/15 text-brand-600 dark:text-brand-300">
            <Network className="h-6 w-6" />
          </span>
          <p className="text-sm text-[rgb(var(--text-muted))]">
            <span className="font-semibold text-[rgb(var(--text))]">A career network, not a list.</span>{' '}
            SDAS provides the foundation — the path is yours to build across industry, academia, and beyond.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
