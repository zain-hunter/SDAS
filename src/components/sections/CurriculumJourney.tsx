import { motion } from 'framer-motion';
import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';
import { JOURNEY_LEVELS } from '@/data/curriculum';
import { Check } from 'lucide-react';

export function CurriculumJourney() {
  return (
    <Section id="journey" className="py-24 sm:py-28 lg:py-32">
      <Reveal>
        <SectionHeader
          eyebrow="Signature Curriculum Journey"
          title="From Statistical Foundations to Intelligent Systems"
          description="A progressive academic journey from understanding data to building intelligent solutions."
        />
      </Reveal>

      {/* Desktop horizontal flow */}
      <div className="mt-16 hidden lg:block">
        <div className="relative">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-7 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />
          <div className="grid grid-cols-7 gap-2">
            {JOURNEY_LEVELS.map((lvl, i) => (
              <Reveal key={lvl.level} delay={i * 80}>
                <div data-cursor="hover" className="group flex flex-col items-center text-center">
                  <div className="relative">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-brand-600 dark:text-brand-300 transition-all duration-300 group-hover:border-brand-500/50 group-hover:bg-brand-600/10 group-hover:scale-110">
                      <lvl.icon className="h-6 w-6" />
                    </span>
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 font-mono text-[10px] font-bold text-white">
                      {lvl.level}
                    </span>
                  </div>
                  <span className="mt-4 font-display text-sm font-semibold text-[rgb(var(--text))]">{lvl.title}</span>
                  <span className="mt-0.5 text-xs text-[rgb(var(--text-faint))]">{lvl.subtitle}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Expanded topics for first level as example */}
        <Reveal delay={200} className="mt-12">
          <div className="grid grid-cols-7 gap-2">
            {JOURNEY_LEVELS.map((lvl) => (
              <div key={lvl.level} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/40 p-4">
                <div className="flex flex-wrap gap-1.5">
                  {lvl.topics.slice(0, 5).map((t) => (
                    <span key={t} className="rounded-md bg-[rgb(var(--surface-2))]/60 px-2 py-1 text-[10px] leading-tight text-[rgb(var(--text-muted))]">
                      {t}
                    </span>
                  ))}
                  {lvl.topics.length > 5 && (
                    <span className="rounded-md bg-brand-600/10 px-2 py-1 text-[10px] text-brand-600 dark:text-brand-300">
                      +{lvl.topics.length - 5} more
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Mobile vertical timeline */}
      <div className="mt-12 lg:hidden">
        <div className="relative border-l-2 border-brand-500/30 pl-6">
          {JOURNEY_LEVELS.map((lvl, i) => (
            <Reveal key={lvl.level} delay={i * 60}>
              <div className="group relative pb-8 last:pb-0">
                <span className="absolute -left-[31px] flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-500/40 bg-[rgb(var(--surface))] text-brand-600 dark:text-brand-300">
                  <lvl.icon className="h-4 w-4" />
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-brand-500">{lvl.level}</span>
                  <span className="font-display text-base font-semibold text-[rgb(var(--text))]">{lvl.title}</span>
                </div>
                <p className="mt-0.5 text-xs text-[rgb(var(--text-faint))]">{lvl.subtitle}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {lvl.topics.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1 rounded-md bg-[rgb(var(--surface-2))]/60 px-2 py-1 text-[11px] text-[rgb(var(--text-muted))]">
                      <Check className="h-2.5 w-2.5 text-brand-500" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
