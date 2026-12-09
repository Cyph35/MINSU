import { COTABATO_TOWNS } from '@/data/census1970';

const SERIES = [
  { key: 'moro', label: 'Majority-Moro towns', color: 'var(--color-moro)' },
  { key: 'lumad', label: 'Majority-Lumad towns', color: 'var(--color-lumad)' },
  { key: 'settler', label: 'Majority-settler towns', color: 'var(--color-settler)' },
] as const;

export function CotabatoChart() {
  const max = 40;
  return (
    <div role="img" aria-label={COTABATO_TOWNS.map((y) => `${y.year}: ${y.moro} Moro, ${y.lumad} Lumad, ${y.settler} settler towns`).join('. ')}>
      <ul className="mb-4 flex flex-wrap gap-4 text-xs text-muted">
        {SERIES.map((s) => <li key={s.key} className="flex items-center gap-1.5"><span className="size-3 rounded-sm" style={{ background: s.color }} />{s.label}</li>)}
      </ul>
      <div className="grid gap-5 sm:grid-cols-3">
        {COTABATO_TOWNS.map((y) => (
          <div key={y.year}>
            <p className="font-display text-xl">{y.year}</p>
            {SERIES.map((s) => (
              <div key={s.key} className="mt-2 flex items-center gap-2 text-xs">
                <div className="h-4 rounded-sm" style={{ width: `${(y[s.key] / max) * 100}%`, minWidth: y[s.key] ? 2 : 0, background: s.color }} />
                <span className="tabular-nums text-text">{y[s.key]}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
