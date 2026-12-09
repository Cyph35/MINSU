import type { Metadata } from 'next';
import { PopulationMap } from '@/components/PopulationMap';
import { CotabatoChart } from '@/components/CotabatoChart';
import { CiteLinks } from '@/components/CiteLinks';
import { CENSUS_1970 } from '@/data/census1970';

export const metadata: Metadata = { title: 'Maps & Data', description: 'Population maps and charts showing how settlement changed Mindanao, Sulu and Palawan.' };

export default function MapsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-xs uppercase tracking-[0.3em] text-emerald">Maps &amp; Data</p>
      <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Who lived where, and how it changed</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
        Two views of the same story: where Muslim and Lumad communities were counted in 1970, and how the make-up of
        Cotabato’s towns shifted between 1918 and 1970.
      </p>

      <section className="mt-12" aria-labelledby="pop">
        <h2 id="pop" className="font-display text-2xl font-semibold">Muslim and Lumad population by province, 1970</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <PopulationMap metric="muslim" />
          <PopulationMap metric="lumad" />
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          Shares are of each province’s total population, counted by mother tongue in the 1970 census and compiled by
          Rodil.<CiteLinks ids={['silva']} /> Because it counts mother tongue, it undercounts Muslims and Lumad who speak
          another language at home, such as Cebuano or Chavacano. Provinces are drawn with today’s boundaries, grouped to
          match the 1970 provinces (for example, 1970 Cotabato covers today’s Cotabato, Maguindanao and Sultan Kudarat).
          Camiguin is not listed in the source table.
        </p>
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer text-gold">Show the data as a table</summary>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[32rem] text-left">
              <thead className="text-xs uppercase tracking-wider text-muted"><tr><th className="py-2 pr-4">1970 province</th><th className="pr-4">Total</th><th className="pr-4">Muslim</th><th>Lumad</th></tr></thead>
              <tbody>
                {CENSUS_1970.map((r) => (
                  <tr key={r.name} className="border-t border-line">
                    <td className="py-2 pr-4">{r.name}</td>
                    <td className="pr-4 tabular-nums">{r.total.toLocaleString()}</td>
                    <td className="pr-4 tabular-nums">{r.muslim.toLocaleString()} ({((r.muslim / r.total) * 100).toFixed(1)}%)</td>
                    <td className="tabular-nums">{r.lumad.toLocaleString()} ({((r.lumad / r.total) * 100).toFixed(1)}%)</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </section>

      <section className="mt-16" aria-labelledby="cot">
        <h2 id="cot" className="font-display text-2xl font-semibold">Cotabato: towns by majority group, 1918–1970</h2>
        <div className="mt-6"><CotabatoChart /></div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          In undivided Cotabato, majority-Moro towns fell from 20 to 10, majority-Lumad towns from 9 (1939) to none, and
          majority-settler towns rose from 3 to 38. Rodil notes similar patterns in Bukidnon and the Zamboanga peninsula.
          <CiteLinks ids={['rodil-overview']} /> The source gives town counts only; it describes, but does not
          tabulate, the population shares for these years.
        </p>
      </section>
    </div>
  );
}
