import { Lock, ArrowUpRight, GraduationCap, FileText, ExternalLink } from 'lucide-react';
import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';
import { PROGRAMS } from '@/data/programs';
import { ADMISSION_STATUS, CONTACT } from '@/data/department';

export function Admissions() {
  const isOpen = ADMISSION_STATUS === 'open';

  return (
    <Section id="admissions" className="py-24 sm:py-28 lg:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-[rgb(var(--border))] glass p-8 sm:p-12 lg:p-16">
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-600/15 blur-[100px]" />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Explore Admissions"
                title="Join the next generation of data leaders"
                description="Admissions to SDAS programs are administered through the Air University central admissions portal."
              />

              <Reveal delay={120} className="mt-8">
                <div className={`inline-flex items-center gap-3 rounded-2xl border px-5 py-4 ${
                  isOpen ? 'border-green-500/30 bg-green-500/10' : 'border-gold-400/30 bg-gold-400/10'
                }`}>
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    isOpen ? 'bg-green-500/20 text-green-600' : 'bg-gold-400/20 text-gold-600'
                  }`}>
                    <Lock className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`font-mono text-[11px] uppercase tracking-wider ${isOpen ? 'text-green-600' : 'text-gold-600'}`}>
                        Current Status
                      </span>
                      <span className="text-xs text-[rgb(var(--text-muted))]">
                        {isOpen ? 'Admissions Open — Fall 2026' : 'Admissions Closed'}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[rgb(var(--text-muted))]">
                      {isOpen
                        ? 'Applications are now open for Fall 2026. Apply through the Air University admissions portal.'
                        : 'Applications are currently closed. Please check back for the next admission cycle.'}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={200} className="mt-8 flex flex-wrap gap-3">
                <a href="#programs" className="group inline-flex items-center gap-2 rounded-full bg-brand-700 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-600">
                  Explore Programs
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a href={CONTACT.admissionsPortal} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/50 px-6 py-3.5 text-sm font-semibold text-[rgb(var(--text))] transition-colors hover:border-brand-500/40">
                  Air University Portal
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/50 px-6 py-3.5 text-sm font-semibold text-[rgb(var(--text))] transition-colors hover:border-brand-500/40">
                  Admission Information
                </a>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={160}>
                <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/50 p-6">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-brand-600" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[rgb(var(--text-faint))]">Programs offered</span>
                  </div>
                  <div className="mt-4 flex flex-col gap-3">
                    {PROGRAMS.map((p) => (
                      <div key={p.id} className="flex items-center justify-between rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface-2))]/40 px-4 py-3.5 transition-colors hover:border-brand-500/30">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 font-display text-xs font-bold text-white">
                            {p.short}
                          </span>
                          <div>
                            <span className="block text-sm font-semibold text-[rgb(var(--text))]">{p.name}</span>
                            <span className="block text-xs text-[rgb(var(--text-faint))]">{p.level} · {p.duration}</span>
                          </div>
                        </div>
                        <FileText className="h-4 w-4 text-[rgb(var(--text-faint))]" />
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
