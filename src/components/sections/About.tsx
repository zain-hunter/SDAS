import { ArrowRight, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';

const PARAGRAPHS = [
  'The Department of Statistics & Data Analytical Sciences offers an interdisciplinary academic environment that goes beyond conventional Data Science. By integrating statistical theory, advanced data analytics, machine learning, artificial intelligence, and computational technologies, the department develops a comprehensive understanding of the entire data lifecycle—from statistical reasoning and data exploration to predictive modeling and intelligent systems.',
  'Our curriculum combines the mathematical and statistical depth of Statistics with the computational and technological capabilities of Data Science and AI, enabling students to transform complex datasets into reliable insights, predictive solutions, and intelligent decision-support systems.',
  'Through rigorous academics, practical learning, research, and emerging technologies, the department prepares graduates for the evolving demands of a data-driven world.',
];

const EQUATION = ['Statistics', 'Computing', 'Analytics', 'AI'];

export function About() {
  return (
    <Section id="about" className="py-24 sm:py-28 lg:py-32">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeader
              eyebrow="Beyond Conventional Data Science"
              title="An interdisciplinary ecosystem for the full data lifecycle"
            />
          </Reveal>
          <div className="mt-7 flex flex-col gap-4">
            {PARAGRAPHS.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className="text-[15px] leading-relaxed text-[rgb(var(--text-muted))] text-pretty">{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={240} className="mt-8">
            <a
              href="#journey"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-300 transition-colors hover:text-brand-500"
            >
              See the academic journey
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        {/* Equation visual */}
        <div className="lg:col-span-7">
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl border border-[rgb(var(--border))] glass p-8 sm:p-10">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-600/15 blur-3xl" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
                Statistics + Computing + Analytics + AI
              </span>
              <p className="mt-3 font-display text-xl font-semibold text-[rgb(var(--text))]">
                = Intelligent Data Solutions
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {EQUATION.map((term, i) => (
                  <motion.div
                    key={term}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="relative rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface-2))]/40 p-5 text-center"
                  >
                    <span className="font-display text-base font-semibold text-[rgb(var(--text))]">{term}</span>
                    {i < EQUATION.length - 1 && (
                      <Plus className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-brand-500 sm:block" />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* mini data language */}
              <div className="mt-8 border-t border-[rgb(var(--border))] pt-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    ['Statistical Theory', 'Probability, inference, modeling'],
                    ['Computing & AI', 'ML, deep learning, GPU computing'],
                    ['Real-World Impact', 'Industry, research, society'],
                  ].map(([t, s]) => (
                    <div key={t} className="rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/40 p-4">
                      <h3 className="font-display text-sm font-semibold text-[rgb(var(--text))]">{t}</h3>
                      <p className="mt-1.5 text-xs text-[rgb(var(--text-faint))]">{s}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
