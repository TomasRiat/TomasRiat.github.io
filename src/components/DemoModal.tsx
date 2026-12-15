import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export type DemoLabels = {
  close: string;
  desktop: string;
  mobile: string;
  newtab: string;
  loading: string;
  note: string;
};

type Props = {
  open: boolean;
  src: string;
  title: string;
  labels: DemoLabels;
  onClose: () => void;
};

/** Visor de demos en un <dialog> nativo con marco de navegador y vista celular. */
export default function DemoModal({ open, src, title, labels, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = 'hidden';
    }
    if (!open && d.open) d.close();
    if (!open) document.documentElement.style.overflow = '';
  }, [open]);

  useEffect(() => {
    setLoaded(false);
    setDevice(window.innerWidth < 768 ? 'mobile' : 'desktop');
  }, [src]);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-label={title}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-paper backdrop:bg-ink/80 backdrop:backdrop-blur-md"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none flex h-full flex-col items-center justify-center gap-3 p-3 md:p-8"
          >
            {/* Barra superior */}
            <div className="pointer-events-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-lg font-semibold">{title}</h2>
                <span className="chip hidden sm:inline-flex">{labels.note}</span>
              </div>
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
                <button type="button" onClick={onClose} className="btn btn-primary !px-3.5 !py-2 !text-xs" autoFocus>
                  {labels.close} ✕
                </button>
              </div>
            </div>

            {/* Marco */}
            <div
              className="pointer-events-auto relative flex min-h-0 w-full flex-1 flex-col overflow-hidden border border-line bg-ink-2 shadow-2xl shadow-black/60 transition-[max-width,border-radius] duration-500"
              style={{
                maxWidth: device === 'mobile' ? 400 : 1400,
                borderRadius: device === 'mobile' ? 36 : 16,
              }}
            >
              <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 truncate rounded-md bg-ink px-3 py-1 font-mono text-[0.7rem] text-fog">{src}</span>
              </div>
              {!loaded && (
                <div className="absolute inset-0 top-10 grid place-items-center">
                  <div className="flex items-center gap-3 font-mono text-sm text-fog">
                    <span className="size-4 animate-spin rounded-full border-2 border-line border-t-signal" />
                    {labels.loading}
                  </div>
                </div>
              )}
              {open && (
                <iframe
                  src={src}
                  title={title}
                  onLoad={() => setLoaded(true)}
                  className="min-h-0 w-full flex-1 bg-white transition-opacity duration-500"
                  style={{ opacity: loaded ? 1 : 0 }}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
                  allow="fullscreen"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
