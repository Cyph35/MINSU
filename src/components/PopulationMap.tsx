import { PROVINCE_PATHS, MAP_VIEWBOX } from '@/components/map/layers';
import { CENSUS_1970 } from '@/data/census1970';

export const BINS = [
  { min: 0, label: 'under 1%', o: 0.12 },
  { min: 1, label: '1–5%', o: 0.3 },
  { min: 5, label: '5–20%', o: 0.5 },
  { min: 20, label: '20–50%', o: 0.75 },
  { min: 50, label: '50% and over', o: 1 },
];
const bin = (p: number) => [...BINS].reverse().find((b) => p >= b.min)!;
const pct = (n: number, t: number) => (n / t) * 100;

export function PopulationMap({ metric }: { metric: 'muslim' | 'lumad' }) {
  const color = metric === 'muslim' ? 'var(--color-moro)' : 'var(--color-lumad)';
  const label = metric === 'muslim' ? 'Muslim' : 'Lumad';
  const byProvince = new Map(CENSUS_1970.flatMap((r) => r.provinces.map((p) => [p, r] as const)));
  return (
    <figure>
      <svg viewBox={MAP_VIEWBOX} className="h-auto w-full" role="img" aria-label={`${label} share of population by 1970 province`}>
        {Object.entries(PROVINCE_PATHS).map(([id, d]) => {
          const r = byProvince.get(id);
          const p = r ? pct(r[metric], r.total) : 0;
          return (
            <path key={id} d={d} fill={r ? color : 'none'} fillOpacity={r ? bin(p).o : 0} stroke="var(--color-line)" strokeWidth="0.8">
              <title>{r ? `${r.name} (1970): ${p.toFixed(1)}% ${label}` : 'Camiguin: not listed in the source table'}</title>
            </path>
          );
        })}
      </svg>
      <figcaption className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
        <span className="font-semibold text-text">{label} share, 1970:</span>
        {BINS.map((b) => (
          <span key={b.label} className="flex items-center gap-1.5"><span className="size-3 rounded-sm border border-line" style={{ background: color, opacity: b.o }} />{b.label}</span>
        ))}
      </figcaption>
    </figure>
  );
}
