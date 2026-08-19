import { Target, Compass, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';
import { VISION_TEXT, MISSION_POINTS } from '@/data/vision';

export function VisionMission() {
  return (
    <Section className="py-24 sm:py-28 lg:py-32">
      <Reveal>
        <SectionHeader
          eyebrow="Vision & Mission"
          title="The principles that guide our academic and research direction"
          align="center"
          className="mx-auto"
        />
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <article className="group relative h-full overflow-hidden rounded-3xl border border-[rgb(var(--border))] glass p-8 sm:p-10">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-600/15 blur-3xl" />
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600/15 text-brand-600 dark:text-brand-300 ring-1 ring-inset ring-brand-500/30">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-[rgb(var(--text))]">Vision</h3>
                <p className="text-xs uppercase tracking-wider text-[rgb(var(--text-faint))]">What we aspire to</p>
              </div>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-[rgb(var(--text-muted))]">{VISION_TEXT}</p>
          </article>
        </Reveal>

        <Reveal delay={100}>
          <article className="group relative h-full overflow-hidden rounded-3xl border border-[rgb(var(--border))] glass p-8 sm:p-10">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold-400/15 blur-3xl" />
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-400/15 text-gold-600 dark:text-gold-300 ring-1 ring-inset ring-gold-400/30">
                <Target className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-[rgb(var(--text))]">Mission</h3>
                <p className="text-xs uppercase tracking-wider text-[rgb(var(--text-faint))]">What we commit to</p>
              </div>
            </div>
            <ul className="mt-5 flex flex-col gap-3">
              {MISSION_POINTS.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-600/15 text-brand-600 dark:text-brand-300">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-sm leading-relaxed text-[rgb(var(--text-muted))]">{point}</span>
                </motion.li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
