import { motion } from 'framer-motion';
import { ArrowRight, Users, FlaskConical, ChevronDown } from 'lucide-react';
import { DEPARTMENT } from '@/data/department';
import { Tilt3D } from '@/components/ui/Primitives';

const JOURNEY_NODES = [
  { label: 'Statistics', x: 60, y: 180 },
  { label: 'Analytics', x: 160, y: 110 },
  { label: 'Data Science', x: 270, y: 170 },
  { label: 'Machine Learning', x: 380, y: 95 },
  { label: 'AI', x: 490, y: 160 },
  { label: 'Intelligent Decisions', x: 600, y: 100 },
];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 lg:pt-40 lg:pb-28">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-50" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(174,1,88,0.18),transparent_70%)]" />
      <div className="absolute -top-40 left-1/4 -z-10 h-[480px] w-[480px] rounded-full bg-brand-600/20 blur-[130px]" />
      <div className="absolute top-32 right-10 -z-10 h-64 w-64 rounded-full bg-gold-400/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Copy */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--surface))]/60 px-3.5 py-1.5 text-xs font-medium text-[rgb(var(--text-muted))] backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-brand-500" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
              </span>
              {DEPARTMENT.name}
              <span className="text-[rgb(var(--text-faint))]">·</span>
              <span className="text-[rgb(var(--text-faint))]">Air University, Islamabad</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 font-display text-[2rem] font-semibold leading-[1.08] tracking-tight text-[rgb(var(--text))] text-balance xs:text-[2.25rem] sm:text-5xl lg:text-[3.75rem]"
            >
              Where Statistical Intelligence meets{' '}
              <span className="relative whitespace-nowrap">
                <span className="text-grad-brand">Data &amp; AI</span>
                <svg className="absolute -bottom-2 left-0 h-3 w-full text-brand-500/50" viewBox="0 0 200 12" preserveAspectRatio="none">
                  <path d="M2 9 Q 100 1 198 9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[rgb(var(--text-muted))] text-pretty sm:text-lg"
            >
              {DEPARTMENT.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              <a
                href="#programs"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-brand transition-all hover:bg-brand-600 sm:px-6 sm:py-3.5"
              >
                Explore Our Programs
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#faculty"
                className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/50 px-5 py-3 text-sm font-semibold text-[rgb(var(--text))] backdrop-blur transition-colors hover:border-brand-500/40 sm:px-6 sm:py-3.5"
              >
                <Users className="h-4 w-4 text-brand-600" />
                <span className="hidden xs:inline">Meet Our Faculty</span><span className="xs:hidden">Faculty</span>
              </a>
              <a
                href="#research"
                className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))]/50 px-5 py-3 text-sm font-semibold text-[rgb(var(--text))] backdrop-blur transition-colors hover:border-brand-500/40 sm:px-6 sm:py-3.5"
              >
                <FlaskConical className="h-4 w-4 text-brand-600" />
                <span className="hidden xs:inline">Explore Research</span><span className="xs:hidden">Research</span>
              </a>
            </motion.div>

            {/* Progression chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-12 flex flex-wrap items-center gap-2 border-t border-[rgb(var(--border))] pt-6"
            >
              {['Statistics', 'Analytics', 'Data Science', 'ML', 'AI', 'Research'].map((t, i) => (
                <span key={t} className="inline-flex items-center gap-2">
                  <span className="rounded-md border border-[rgb(var(--border))] bg-[rgb(var(--surface-2))]/60 px-2.5 py-1 font-mono text-[11px] text-[rgb(var(--text-muted))]">
                    {t}
                  </span>
                  {i < 5 && <span className="text-brand-500/60">→</span>}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Data-viz visual */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Tilt3D max={6}>
                <div className="relative overflow-hidden rounded-3xl border border-[rgb(var(--border))] glass p-1 shadow-2xl">
                  <DataVizCanvas />
                  <div className="absolute inset-x-3 bottom-3 rounded-2xl glass-strong p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">The equation</span>
                      <span className="font-mono text-[10px] text-[rgb(var(--text-faint))]">SDAS / 01</span>
                    </div>
                    <p className="mt-2 font-display text-sm font-medium text-[rgb(var(--text))]">
                      Statistics <span className="text-brand-600">+</span> Computing <span className="text-brand-600">+</span> Analytics{' '}
                      <span className="text-brand-600">+</span> AI <span className="text-brand-600">=</span> Intelligent Data Solutions
                    </p>
                  </div>
                </div>
              </Tilt3D>
            </motion.div>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[rgb(var(--text-faint))] transition-colors hover:text-brand-600 lg:flex">
        <span className="text-[10px] font-medium uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}

/** Animated SVG: scatter points, distribution curve, connecting lines forming a journey */
function DataVizCanvas() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[rgb(var(--bg-elev))]/40 sm:aspect-[5/4]">
      <svg viewBox="0 0 660 280" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        {/* grid */}
        <defs>
          <pattern id="heroGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(174,1,88,0.08)" strokeWidth="1" />
          </pattern>
          <linearGradient id="curveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(174,1,88,0.35)" />
            <stop offset="100%" stopColor="rgba(174,1,88,0)" />
          </linearGradient>
        </defs>
        <rect width="660" height="280" fill="url(#heroGrid)" />

        {/* Bell curve (distribution) */}
        <motion.path
          d="M 40 230 Q 130 230 160 150 Q 200 50 240 150 Q 270 230 360 230"
          fill="none"
          stroke="rgba(174,1,88,0.5)"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.4, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 40 230 Q 130 230 160 150 Q 200 50 240 150 Q 270 230 360 230 L 360 230 L 40 230 Z"
          fill="url(#curveGrad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
        />

        {/* Scatter points */}
        {[
          [90, 200], [120, 180], [150, 210], [180, 165], [210, 190],
          [100, 170], [140, 195], [170, 145], [200, 175], [230, 160],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="2.5"
            fill="rgba(174,1,88,0.55)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + i * 0.05, duration: 0.4 }}
          />
        ))}

        {/* Journey path connecting nodes */}
        <motion.path
          d={JOURNEY_NODES.map((n, i) => `${i === 0 ? 'M' : 'L'} ${n.x} ${n.y}`).join(' ')}
          fill="none"
          stroke="rgba(174,1,88,0.35)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, delay: 0.8, ease: 'easeInOut' }}
        />

        {/* Journey nodes */}
        {JOURNEY_NODES.map((n, i) => (
          <g key={n.label}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="5"
              fill="#ae0158"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.2, duration: 0.4 }}
            />
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="10"
              fill="none"
              stroke="rgba(174,1,88,0.3)"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.2, duration: 0.5 }}
            />
            <motion.text
              x={n.x}
              y={n.y - 16}
              textAnchor="middle"
              className="font-mono"
              fontSize="9"
              fill="rgba(var(--text-muted))"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 + i * 0.2, duration: 0.4 }}
            >
              {n.label}
            </motion.text>
          </g>
        ))}

        {/* Bar chart mini */}
        {[200, 165, 130, 95, 60].map((h, i) => (
          <motion.rect
            key={i}
            x={430 + i * 22}
            y={230 - h}
            width="14"
            height={h}
            rx="2"
            fill="rgba(174,1,88,0.35)"
            initial={{ height: 0, y: 230 }}
            animate={{ height: h, y: 230 - h }}
            transition={{ delay: 1.4 + i * 0.08, duration: 0.5, ease: 'easeOut' }}
          />
        ))}
      </svg>
    </div>
  );
}
