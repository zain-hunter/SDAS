import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Section, SectionHeader, Reveal } from '@/components/ui/Primitives';
import { GALLERY, GALLERY_CATEGORIES, type GalleryCategory } from '@/data/gallery';

export function Gallery() {
  const [filter, setFilter] = useState<'All' | GalleryCategory>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = filter === 'All' ? GALLERY : GALLERY.filter((g) => g.category === filter);

  const navigate = (dir: -1 | 1) => {
    setLightbox((cur) => {
      if (cur === null) return cur;
      const next = cur + dir;
      if (next < 0) return items.length - 1;
      if (next >= items.length) return 0;
      return next;
    });
  };

  return (
    <Section id="gallery" className="py-24 sm:py-28 lg:py-32">
      <Reveal>
        <SectionHeader
          eyebrow="Life at SDAS"
          title="A visual window into the department community"
          description="Moments from seminars, workshops, labs, and campus life at Air University."
        />
      </Reveal>

      <Reveal delay={100} className="mt-8">
        <div className="flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                filter === c
                  ? 'bg-brand-700 text-white'
                  : 'border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/40 text-[rgb(var(--text-muted))] hover:border-brand-500/40'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[260px] sm:gap-4 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 70} className={item.span ? 'col-span-2 row-span-2 sm:col-span-2 sm:row-span-2' : ''}>
            <figure
              data-cursor="hover"
              onClick={() => setLightbox(i)}
              className="group relative h-full w-full cursor-pointer overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))]"
            >
              <img src={item.src} alt={item.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="font-display text-sm font-semibold text-white sm:text-base">{item.title}</h3>
                <p className="mt-1 text-xs text-white/70 opacity-0 transition-all duration-300 group-hover:opacity-100">{item.caption}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && items[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <button type="button" onClick={() => setLightbox(null)} aria-label="Close" className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10">
              <X className="h-5 w-5" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); navigate(-1); }} aria-label="Previous" className="absolute left-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); navigate(1); }} aria-label="Next" className="absolute right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10">
              <ChevronRight className="h-5 w-5" />
            </button>
            <motion.figure
              key={items[lightbox].id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl"
            >
              <img src={items[lightbox].src} alt={items[lightbox].caption} className="max-h-[75vh] w-full object-contain" />
              <figcaption className="mt-4 text-center">
                <h3 className="font-display text-lg font-semibold text-white">{items[lightbox].title}</h3>
                <p className="mt-1 text-sm text-white/70">{items[lightbox].caption}</p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
