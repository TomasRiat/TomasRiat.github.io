/** Portada generativa para proyectos sin capturas públicas (trabajos confidenciales). */
type Props = { title: string; category: string; accent: string; stack: string[] };

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

const glyphs: Record<string, string> = {
  saas: 'M4 6h16v10H4zM8 20h8M12 16v4',
  web: 'M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18',
  platform: 'M4 5h7v6H4zM13 5h7v4h-7zM13 11h7v8h-7zM4 13h7v6H4z',
  desktop: 'M3 5h18v11H3zM9 20h6M12 16v4',
  ai: 'M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z',
  games: 'M6 9h12a3 3 0 0 1 3 3v2a3 3 0 0 1-5 2l-1-1H9l-1 1a3 3 0 0 1-5-2v-2a3 3 0 0 1 3-3zM8 11v3M6.5 12.5h3',
  mobile: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
};

export default function ProjectArt({ title, category, accent, stack }: Props) {
  const h = hash(title);
  const cols = 12;
  const rows = 7;
  const cells = Array.from({ length: cols * rows }, (_, i) => ((h >> i % 29) ^ (i * 2654435761)) % 7);
  return (
    <div
      className="relative size-full overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at ${20 + (h % 60)}% 0%, color-mix(in oklab, ${accent} 38%, transparent), transparent 60%), var(--color-ink-3)`,
      }}
    >
      <svg viewBox={`0 0 ${cols * 10} ${rows * 10}`} className="absolute inset-0 size-full opacity-60" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {cells.map((v, i) =>
          v < 2 ? (
            <rect
              key={i}
              x={(i % cols) * 10 + 3}
              y={Math.floor(i / cols) * 10 + 3}
              width="4"
              height="4"
              rx="1"
              fill={v === 0 ? accent : 'currentColor'}
              className="text-paper/15"
              opacity={v === 0 ? 0.55 : 1}
            />
          ) : null,
        )}
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute right-[8%] bottom-[10%] size-[38%] transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6"
        fill="none"
        stroke={accent}
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={glyphs[category] ?? glyphs.web} />
      </svg>
      <div className="absolute bottom-4 left-4 font-mono text-[0.65rem] leading-5 text-paper/55">
        {stack.slice(0, 3).map((s) => (
          <div key={s}>
            <span style={{ color: accent }}>›</span> {s}
          </div>
        ))}
      </div>
    </div>
  );
}
