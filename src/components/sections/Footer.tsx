import { ArrowUp, Sparkles, Instagram, Linkedin, Facebook, Phone, Mail } from 'lucide-react';
import { DEPARTMENT, CONTACT, NAV_LINKS } from '@/data/department';

export function Footer() {
  return (
    <footer className="relative mt-12 overflow-hidden border-t border-[rgb(var(--border))] bg-[rgb(var(--bg-elev))]">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute -bottom-40 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-brand-600/10 blur-[120px]" />

      {/* CTA banner */}
      <div className="relative mx-auto max-w-[1440px] px-4 pt-16 sm:px-8 sm:pt-20 lg:px-10">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-600/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">
            <Sparkles className="h-3.5 w-3.5" />
            From Data to Intelligence. From Learning to Impact.
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-3xl font-semibold leading-[1.15] text-[rgb(var(--text))] text-balance sm:text-4xl lg:text-[2.75rem]">
            Where Statistical Intelligence Meets Data, Computing &amp; Artificial Intelligence
          </h2>
          <p className="mt-5 max-w-xl text-base text-[rgb(var(--text-muted))] text-pretty">
            Explore a multidisciplinary academic environment where statistical thinking, analytical intelligence, computational skills, and AI come together.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#programs" className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-600">Explore Programs</a>
            <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/50 px-6 py-3.5 text-sm font-semibold text-[rgb(var(--text))] transition-colors hover:border-brand-500/40">Discover SDAS</a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/50 px-6 py-3.5 text-sm font-semibold text-[rgb(var(--text))] transition-colors hover:border-brand-500/40">Contact Department</a>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="relative mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-10 border-t border-[rgb(var(--border))] pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <a href="#home" className="flex flex-wrap items-center gap-3">
              <img src="/images/image.png" alt="Air University" className="h-10 w-auto object-contain" />
              <span className="h-10 w-px bg-[rgb(var(--border))]" aria-hidden="true" />
              <img src="/images/image copy.png" alt="Department of Statistics and Data Analytical Sciences" className="h-12 w-12 rounded-full object-contain" />
              <span className="flex min-w-[180px] flex-col leading-none">
                <span className="font-display text-sm font-semibold text-[rgb(var(--text))]">{DEPARTMENT.shortName}</span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.15em] text-[rgb(var(--text-faint))]">Air University</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[rgb(var(--text-muted))]">
              {DEPARTMENT.name} — transforming data into knowledge, knowledge into insight, and insight into intelligent decisions.
            </p>
            <p className="mt-4 font-mono text-xs text-[rgb(var(--text-faint))]">Statistics · Analytics · Computing · AI</p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[rgb(var(--text-faint))]">Quick Links</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_LINKS.filter((l) => l.label !== 'Home').slice(0, 6).map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-[rgb(var(--text-muted))] transition-colors hover:text-brand-600">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[rgb(var(--text-faint))]">Contact</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-[rgb(var(--text-muted))]">
              <li>{CONTACT.address}</li>
              <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-brand-500" /><a href={`tel:${CONTACT.phoneIntl}`} className="transition-colors hover:text-brand-600">{CONTACT.phone}</a></li>
              <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-brand-500" /><a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-brand-600">{CONTACT.email}</a></li>
            </ul>
            <div className="mt-4 flex gap-2">
              <a href={CONTACT.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(var(--border-strong))] text-[rgb(var(--text-muted))] transition-colors hover:border-brand-500/40 hover:text-brand-600">
                <Instagram className="h-4 w-4" />
              </a>
              <a href={CONTACT.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(var(--border-strong))] text-[rgb(var(--text-muted))] transition-colors hover:border-brand-500/40 hover:text-brand-600">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href={CONTACT.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(var(--border-strong))] text-[rgb(var(--text-muted))] transition-colors hover:border-brand-500/40 hover:text-brand-600">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[rgb(var(--border))] pt-8 sm:flex-row">
          <p className="text-xs text-[rgb(var(--text-faint))]">
            © 2026 {DEPARTMENT.name}, {DEPARTMENT.university}. All rights reserved. Developed by M. Zain
          </p>
          <a href="#home" className="inline-flex items-center gap-1.5 text-xs font-medium text-[rgb(var(--text-muted))] transition-colors hover:text-brand-600">
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
