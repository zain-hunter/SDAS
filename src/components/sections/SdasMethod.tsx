import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { Section, Reveal } from '@/components/ui/Primitives';
import { SDAS_METHOD } from '@/data/features';

export function SdasMethod() {
  return (
    <Section className="py-24 sm:py-28 lg:py-32">
      <div className="relative overflow-hidden rounded-[2rem] border border-[rgb(var(--border))] glass p-8 sm:p-12 lg:p-16">
        <div className="absolute inset-0 bg-dotgrid opacity-30" />
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-brand-600/15 blur-[100px]" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-gold-400/10 blur-[100px]" />

        <div className="relative">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">The SDAS Method</span>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight text-[rgb(var(--text))] sm:text-4xl">
              Don't just learn data. Learn how to understand it, model it, and make it intelligent.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {SDAS_METHOD.map((s, i) => (
              <Reveal key={s.step} delay={i * 80}>
                <div data-cursor="hover" className="group relative h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/50 p-5 transition-all duration-300 hover:border-brand-500/40 hover:bg-[rgb(var(--surface))]/80">
                    <span className="font-mono text-2xl font-medium text-brand-500/80 transition-colors group-hover:text-brand-600">
                      {s.step}
                    </span>
                    <span className="mt-3 font-display text-base font-semibold text-[rgb(var(--text))]">{s.title}</span>
                    <span className="mt-1.5 text-xs leading-relaxed text-[rgb(var(--text-muted))]">{s.text}</span>
                  </div>
                  {i < SDAS_METHOD.length - 1 && (
                    <span className="absolute -right-2 top-1/2 hidden h-px w-4 -translate-y-1/2 bg-gradient-to-r from-brand-500/40 to-transparent lg:block" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <figure className="mt-12 flex max-w-3xl items-start gap-4 border-l-2 border-brand-500/50 pl-6">
              <Quote className="mt-1 h-6 w-6 shrink-0 text-brand-500/60" />
              <blockquote>
                <p className="font-display text-xl font-medium leading-snug text-[rgb(var(--text))] text-pretty sm:text-2xl">
                  "Data becomes powerful when disciplined reasoning meets imaginative possibility."
                </p>
                <figcaption className="mt-3 font-mono text-xs uppercase tracking-wider text-[rgb(var(--text-faint))]">
                  The SDAS perspective
                </figcaption>
              </blockquote>
            </figure>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
