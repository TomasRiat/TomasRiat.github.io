import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export type StageItem = {
  slug: string;
  title: string;
  tagline: string;
  demo: string;
  href: string;
  accent: string;
  categoryLabel: string;
};

type Labels = {
  desktop: string;
  mobile: string;
  newtab: string;
  loading: string;
  note: string;
  case: string;
  click: string;
};

/** Escenario de demos embebidas: elegís un proyecto y la demo corre en la misma página. */
export default function DemoStage({ items, labels, lang }: { items: StageItem[]; labels: Labels; lang: 'es' | 'en' }) {
  const [active, setActive] = useState(0);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [loaded, setLoaded] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const item = items[active];
  const src = lang === 'en' ? `${item.demo}?lang=en` : item.demo;

  useEffect(() => {
    if (window.innerWidth < 768) setDevice('mobile');
  }, []);

  useEffect(() => {
    setLoaded(false);
    setEngaged(false);
    // Lleva la pestaña activa a la vista en la lista con scroll horizontal (celular)
    const el = tabsRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`);
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [active]);

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]" style={{ '--accent': item.accent } as CSSProperties}>
      {/* Lista de demos */}
      <div
        ref={tabsRef}
        role="tablist"
        aria-orientation="vertical"
        className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:max-h-[680px] lg:flex-col lg:overflow-x-visible lg:overflow-y-auto lg:px-0 lg:pr-2 lg:pb-0"
      >
        {items.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.slug}
              data-i={i}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={`group relative w-64 shrink-0 snap-start rounded-2xl border p-4 text-left transition-colors lg:w-auto ${
                on ? 'border-paper/30 bg-ink-3' : 'border-line bg-ink-2 hover:border-paper/20'
              }`}
            >
              {on && (
                <motion.span
                  layoutId="stage-bar"
                  className="absolute top-4 bottom-4 left-0 w-[3px] rounded-full"
                  style={{ background: it.accent }}
                />
              )}
              <span className="font-mono text-[0.65rem] tracking-wider text-fog uppercase">{it.categoryLabel}</span>
              <span className="mt-1 block font-display leading-snug font-semibold">{it.title}</span>
              <span className={`mt-1 line-clamp-2 text-xs leading-relaxed text-paper/55 ${on ? '' : 'lg:hidden'}`}>
                {it.tagline}
              </span>
            </button>
          );
        })}
      </div>

      {/* Escenario */}
      <div className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <AnimatePresence mode="wait">
            <motion.a
              key={item.slug}
              href={item.href}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="text-sm text-paper/70 underline-offset-4 hover:text-paper hover:underline"
            >
              {labels.case} →
            </motion.a>
          </AnimatePresence>
          <div className="flex items-center gap-2">
            <div className="hidden rounded-full border border-line bg-ink-2 p-1 md:flex" role="group">
              {(['desktop', 'mobile'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={device === d}
                  onClick={() => setDevice(d)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    device === d ? 'bg-paper text-ink' : 'text-paper/70 hover:text-paper'
                  }`}
                >
                  {labels[d]}
                </button>
              ))}
            </div>
            <a href={src} target="_blank" rel="noopener" className="btn btn-ghost !px-3.5 !py-2 !text-xs">
              {labels.newtab} ↗
            </a>
          </div>
        </div>

        <div className="grid place-items-center rounded-[22px] border border-line bg-ink-2/60 p-2 md:p-4">
          <div
            className="relative flex w-full flex-col overflow-hidden border border-line bg-ink shadow-2xl shadow-black/60 transition-[max-width,border-radius] duration-500"
            style={{
              maxWidth: device === 'mobile' ? 390 : 1400,
              borderRadius: device === 'mobile' ? 34 : 14,
              height: device === 'mobile' ? 'min(780px, 82vh)' : 'min(680px, 80vh)',
            }}
          >
            <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 truncate rounded-md bg-ink-2 px-3 py-1 font-mono text-[0.7rem] text-fog">{item.demo}</span>
              <span className="ml-auto hidden font-mono text-[0.65rem] text-fog sm:inline">{labels.note}</span>
            </div>
            <div className="relative min-h-0 flex-1">
              {!loaded && (
                <div className="absolute inset-0 grid place-items-center">
                  <div className="flex items-center gap-3 font-mono text-sm text-fog">
                    <span className="size-4 animate-spin rounded-full border-2 border-line border-t-[var(--accent)]" />
                    {labels.loading}
                  </div>
                </div>
              )}
              <iframe
                key={src}
                src={src}
                title={item.title}
                loading="lazy"
                onLoad={() => setLoaded(true)}
                className="absolute inset-0 size-full bg-white transition-opacity duration-500"
                style={{ opacity: loaded ? 1 : 0 }}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads"
              />
              {/* Capa para que la rueda del mouse / el dedo no queden atrapados en la demo hasta que la toques */}
              {loaded && !engaged && (
                <button
                  type="button"
                  onClick={() => setEngaged(true)}
                  className="group absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/50 via-transparent to-transparent pb-6"
                >
                  <span className="chip !border-paper/30 !bg-ink/85 !px-4 !py-2 !text-xs !text-paper backdrop-blur transition-transform group-hover:-translate-y-1">
                    ☝ {labels.click}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
