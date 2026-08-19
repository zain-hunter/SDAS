import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, DEPARTMENT } from '@/data/department';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useThemeContext } from '@/components/ui/ThemeProvider';

export function Navbar() {
  const { theme, toggle } = useThemeContext();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong border-b border-[rgb(var(--border))]' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-8 lg:px-10">
        {/* Logo */}
        <a href="#home" className="group flex min-w-0 items-center gap-2 sm:gap-3">
          <img src="/images/image.png" alt="Air University" className="h-8 w-auto shrink-0 object-contain sm:h-10" />
          <span className="h-8 w-px shrink-0 bg-[rgb(var(--border))] sm:h-10" aria-hidden="true" />
          <img src="/images/image copy.png" alt="Department of Statistics and Data Analytical Sciences" className="h-9 w-9 shrink-0 rounded-full object-contain sm:h-10 sm:w-10" />
          <span className="hidden min-w-0 flex-col leading-none md:flex">
            <span className="truncate font-display text-sm font-bold tracking-tight text-[rgb(var(--text))]">{DEPARTMENT.shortName}</span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.15em] text-[rgb(var(--text-faint))]">Air University</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-0.5 2xl:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[rgb(var(--text-muted))] transition-colors hover:bg-[rgb(var(--surface-2))] hover:text-[rgb(var(--text))]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle theme={theme} toggle={toggle} />
          <a
            href="#programs"
            className="group hidden items-center gap-1.5 rounded-full bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-brand-600 sm:inline-flex"
          >
            Explore Programs
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[rgb(var(--border))] text-[rgb(var(--text))] xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="2xl:hidden"
          >
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[calc(100vh-76px)] overflow-y-auto glass-strong border-t border-[rgb(var(--border))]"
            >
              <div className="px-5 py-5">
                <div className="grid grid-cols-2 gap-1.5">
                  {NAV_LINKS.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-[rgb(var(--text-muted))] transition-colors hover:bg-[rgb(var(--surface-2))] hover:text-[rgb(var(--text))]"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[rgb(var(--text-faint))]" />
                    </motion.a>
                  ))}
                </div>
                <a
                  href="#programs"
                  onClick={() => setOpen(false)}
                  className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-brand-700 px-4 py-3 text-sm font-semibold text-white"
                >
                  Explore Programs
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
