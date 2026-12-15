import { useMemo, useState, type CSSProperties, type PointerEvent } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import type { CardData } from '@/lib/projects';
import DemoModal, { type DemoLabels } from './DemoModal';
import ProjectArt from './ProjectArt';

type Labels = {
  all: string;
  featured: string;
  demo: string;
  case: string;
  live: string;
  empty: string;
  count: string;
  more: string;
  less: string;
  categories: Record<string, string>;
  modal: DemoLabels;
};

const INITIAL = 6;

export default function ProjectGrid({ cards, labels, lang }: { cards: CardData[]; labels: Labels; lang: 'es' | 'en' }) {
  const [filter, setFilter] = useState<string>('all');
  const [expanded, setExpanded] = useState(false);
  const [demo, setDemo] = useState<CardData | null>(null);
  const reduce = useReducedMotion();

  const cats = useMemo(() => {
    const present = new Set(cards.map((c) => c.category));
    return Object.keys(labels.categories).filter((c) => present.has(c));
  }, [cards, labels.categories]);

  const filtered = filter === 'all' ? cards : cards.filter((c) => c.category === filter);
  const visible = expanded ? filtered : filtered.slice(0, INITIAL);
  const hidden = filtered.length - visible.length;

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div>
      {/* Filtros */}
      <LayoutGroup id="filters">
        <div role="tablist" aria-label="Filtro" className="mb-10 flex flex-wrap gap-2">
          {['all', ...cats].map((c) => {
            const active = filter === c;
            const n = c === 'all' ? cards.length : cards.filter((x) => x.category === c).length;
            return (
              <button
                key={c}
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(c);
                  setExpanded(false);
                }}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active ? 'text-ink' : 'text-paper/70 hover:text-paper'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pill"
                    className="absolute inset-0 rounded-full bg-paper"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">
                  {c === 'all' ? labels.all : labels.categories[c]}
                  <span className={`ml-1.5 font-mono text-[0.7rem] ${active ? 'text-ink/60' : 'text-fog'}`}>{n}</span>
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      {/* Grilla */}
      <motion.ul layout={!reduce} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((c, i) => (
            <motion.li
              key={c.slug}
              layout={!reduce}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: Math.min(i * 0.03, 0.2) }}
            >
              <article
                onPointerMove={onMove}
                className="spot group flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-line bg-ink-2 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-paper/25"
                style={{ '--accent': c.accent } as CSSProperties}
              >
                <a href={c.href} className="relative block aspect-[16/10] overflow-hidden bg-ink-3" tabIndex={-1} aria-hidden="true">
                  {c.img ? (
                    <img
                      src={c.img.src}
                      srcSet={c.img.srcset}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      width={c.img.w}
                      height={c.img.h}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                    />
                  ) : (
                    <ProjectArt title={c.title} category={c.category} accent={c.accent} stack={c.stack} />
                  )}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="chip !bg-ink/75 backdrop-blur">{c.categoryLabel}</span>
                    {c.demo && (
                      <span className="chip !border-volt/40 !bg-ink/75 !text-volt backdrop-blur">● Demo</span>
                    )}
                  </div>
                </a>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[0.7rem] text-fog">
                    <span
                      className="size-1.5 rounded-full"
                      style={{ background: c.status === 'production' ? 'var(--color-volt)' : 'var(--color-fog)' }}
                    />
                    {c.statusLabel} · {c.kindLabel}
                  </div>
                  <h3 className="font-display text-xl leading-tight font-semibold">
                    <a href={c.href} className="after:absolute after:inset-0 after:content-[''] focus:outline-none">
                      {c.title}
                    </a>
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-paper/65">{c.tagline}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
                    {c.stack.slice(0, 5).map((s) => (
                      <li key={s} className="chip !text-[0.68rem]">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="relative z-10 mt-auto flex flex-wrap gap-2 pt-6">
                    {c.demo && (
                      <button type="button" onClick={() => setDemo(c)} className="btn btn-primary !px-4 !py-2 !text-sm">
                        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        {labels.demo}
                      </button>
                    )}
                    <a href={c.href} className="btn btn-ghost !px-4 !py-2 !text-sm">
                      {labels.case} →
                    </a>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {visible.length === 0 && <p className="text-fog">{labels.empty}</p>}

      {(hidden > 0 || expanded) && filtered.length > INITIAL && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => {
              if (expanded) document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' });
              setExpanded(!expanded);
            }}
            aria-expanded={expanded}
            className="btn btn-ghost group !px-7 !py-3.5"
          >
            {expanded ? labels.less : `${labels.more} (${hidden})`}
            <svg
              viewBox="0 0 24 24"
              className={`size-4 transition-transform duration-500 ${expanded ? 'rotate-180' : 'group-hover:translate-y-0.5'}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      )}

      <DemoModal
        open={!!demo}
        src={demo?.demo ? (lang === 'en' ? `${demo.demo}?lang=en` : demo.demo) : ''}
        title={demo?.title ?? ''}
        labels={labels.modal}
        onClose={() => setDemo(null)}
      />
    </div>
  );
}
