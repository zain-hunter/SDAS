import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowUpRight, User, Mail, Linkedin } from 'lucide-react';
import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';
import { PEOPLE, type Person, type PersonCategory } from '@/data/faculty';

const CATEGORIES: ('All' | PersonCategory)[] = ['All', 'Faculty', 'Staff', 'Consultant'];

export function People() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | PersonCategory>('All');
  const [selected, setSelected] = useState<Person | null>(null);

  const filtered = useMemo(() => {
    return PEOPLE.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const q = query.toLowerCase();
      const matchQuery =
        !q ||
        (p.name?.toLowerCase().includes(q) ?? false) ||
        p.designation.toLowerCase().includes(q) ||
        p.expertise.some((e) => e.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [query, category]);

  return (
    <Section id="faculty" className="py-24 sm:py-28 lg:py-32">
      <Reveal>
        <SectionHeader
          eyebrow="Faculty & Staff"
          title="The people behind the department"
          description="A directory of faculty, staff, and consultants who shape the SDAS experience."
        />
      </Reveal>

      {/* Search + filter */}
      <Reveal delay={100} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[rgb(var(--text-faint))]" />
          <input
            type="text"
            placeholder="Search by name, role, expertise..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/60 py-2.5 pl-10 pr-4 text-sm text-[rgb(var(--text))] placeholder-[rgb(var(--text-faint))] outline-none transition-colors focus:border-brand-500/50"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                category === c
                  ? 'bg-brand-700 text-white'
                  : 'border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/40 text-[rgb(var(--text-muted))] hover:border-brand-500/40'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Cards */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((person, i) => (
          <Reveal key={person.id} delay={(i % 3) * 80}>
            <article
              data-cursor="hover"
              onClick={() => setSelected(person)}
              className="group relative h-full cursor-pointer overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-brand"
            >
              <div className="flex items-start gap-4">
                <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600/20 to-brand-800/20 text-brand-600 dark:text-brand-300 ring-1 ring-inset ring-brand-500/20">
                  {person.image ? (
                    <img src={person.image} alt={person.name ?? 'Profile'} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-7 w-7" />
                  )}
                </span>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[rgb(var(--text))]">
                      {person.name ?? 'Name to be announced'}
                    </h3>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[rgb(var(--text-faint))] transition-all group-hover:text-brand-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-brand-600 dark:text-brand-300">{person.designation}</p>
                  <span className="mt-2 inline-flex w-fit rounded-md bg-[rgb(var(--surface-2))]/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[rgb(var(--text-faint))]">
                    {person.category}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {person.expertise.slice(0, 3).map((e) => (
                  <span key={e} className="rounded-md bg-brand-600/10 px-2 py-0.5 text-[11px] text-brand-600 dark:text-brand-300">
                    {e}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-[rgb(var(--text-faint))]">No results match your search.</p>
      )}

      {/* Profile modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[rgb(var(--border))] glass-strong p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(var(--border))] text-[rgb(var(--text-muted))] transition-colors hover:text-brand-500"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-start gap-5">
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600/20 to-brand-800/20 text-brand-600 dark:text-brand-300 ring-1 ring-inset ring-brand-500/20">
                  {selected.image ? (
                    <img src={selected.image} alt={selected.name ?? 'Profile'} loading="lazy" decoding="async" className="h-full w-full rounded-2xl object-cover" />
                  ) : (
                    <User className="h-10 w-10" />
                  )}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[rgb(var(--text))]">
                    {selected.name ?? 'Name to be announced'}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-300">{selected.designation}</p>
                  <span className="mt-2 inline-block rounded-md bg-[rgb(var(--surface-2))]/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[rgb(var(--text-faint))]">
                    {selected.category}
                  </span>
                </div>
              </div>

              {selected.qualification && (
                <p className="mt-5 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface-2))]/40 p-4 text-sm text-[rgb(var(--text-muted))]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-brand-600 dark:text-brand-300">Qualification</span>
                  <br />
                  {selected.qualification}
                </p>
              )}

              <p className="mt-5 text-sm leading-relaxed text-[rgb(var(--text-muted))]">{selected.description}</p>

              <div className="mt-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[rgb(var(--text-faint))]">Expertise</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.expertise.map((e) => (
                    <span key={e} className="rounded-lg bg-brand-600/10 px-3 py-1.5 text-xs font-medium text-brand-600 dark:text-brand-300">
                      {e}
                    </span>
                  ))}
                </div>
              </div>

              {(selected.email || selected.linkedin) && (
                <div className="mt-6 flex gap-3">
                  {selected.email && (
                    <a href={`mailto:${selected.email}`} className="flex items-center gap-2 rounded-full border border-[rgb(var(--border-strong))] px-4 py-2 text-sm text-[rgb(var(--text))] transition-colors hover:border-brand-500/40">
                      <Mail className="h-4 w-4 text-brand-500" /> Email
                    </a>
                  )}
                  {selected.linkedin && (
                    <a href={selected.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-[rgb(var(--border-strong))] px-4 py-2 text-sm text-[rgb(var(--text))] transition-colors hover:border-brand-500/40">
                      <Linkedin className="h-4 w-4 text-brand-500" /> LinkedIn
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
