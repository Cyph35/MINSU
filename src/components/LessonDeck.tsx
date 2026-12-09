'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CiteLinks } from '@/components/CiteLinks';
import { PopulationMap } from '@/components/PopulationMap';
import { CotabatoChart } from '@/components/CotabatoChart';
import type { Slide } from '@/data/lessons/land';

function Body({ s }: { s: Slide }) {
  switch (s.kind) {
    case 'title':
      return (<>
        <p className="mt-4 max-w-2xl text-xl text-muted">{s.subtitle}</p>
        <p className="mt-8 text-xs uppercase tracking-[0.3em] text-emerald">By the end you can</p>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-lg">{s.goals.map((g) => <li key={g}>{g}</li>)}</ul>
      </>);
    case 'points':
      return (
        <div className={s.image ? 'mt-6 grid gap-6 md:grid-cols-[1fr_20rem]' : 'mt-6'}>
          <ul className="list-disc space-y-4 pl-6 text-lg leading-relaxed sm:text-xl">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
          {s.image && (
            <figure className="self-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image.src} alt={s.image.alt} className="max-h-[60vh] w-full object-contain" />
              <figcaption className="mt-2 text-xs text-muted">{s.image.credit}</figcaption>
            </figure>
          )}
        </div>
      );
    case 'timeline':
      return (<dl className="mt-6 space-y-3">{s.rows.map((r) => (
        <div key={r.when} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-line pt-3 sm:grid-cols-[6rem_1fr]">
          <dt className="font-display text-xl text-gold sm:text-2xl">{r.when}</dt><dd className="text-base leading-relaxed sm:text-lg">{r.what}</dd>
        </div>))}</dl>);
    case 'map':
      return (<><div className="mt-4 grid gap-4 md:grid-cols-2"><PopulationMap metric="muslim" /><PopulationMap metric="lumad" /></div><p className="mt-3 text-sm text-muted">{s.caption}</p></>);
    case 'chart':
      return (<><div className="mt-6"><CotabatoChart /></div><p className="mt-6 max-w-3xl text-lg text-muted">{s.caption}</p></>);
    case 'quotes':
      return <div className="mt-6 space-y-6">{s.quotes.map((q) => <blockquote key={q.who} className="border-l-2 border-gold pl-5"><p className="font-display text-xl italic leading-relaxed sm:text-2xl">“{q.text}”</p><footer className="mt-2 text-sm text-muted">{q.who}</footer></blockquote>)}</div>;
    case 'discuss':
      return <ol className="mt-6 list-decimal space-y-4 pl-6 text-lg leading-relaxed sm:text-xl">{s.questions.map((q) => <li key={q}>{q}</li>)}</ol>;
  }
}

export function LessonDeck({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const go = useCallback((d: number) => setI((n) => Math.min(slides.length - 1, Math.max(0, n + d))), [slides.length]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1);
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [go]);
  const s = slides[i];
  return (
    <div ref={root} className="flex min-h-[calc(100dvh-5rem)] flex-col bg-ink px-4 py-6 sm:px-10">
      <div className="flex items-center justify-between text-xs text-muted">
        <span aria-live="polite">Slide {i + 1} of {slides.length}</span>
        <button type="button" className="rounded border border-line px-3 py-1.5 hover:text-text" onClick={() => (document.fullscreenElement ? document.exitFullscreen() : root.current?.requestFullscreen())}>Fullscreen</button>
      </div>
      <div className="mx-auto mt-4 w-full max-w-5xl flex-1">
        <h1 className="font-display text-3xl font-semibold sm:text-5xl">{s.title}</h1>
        <Body s={s} />
        {'cite' in s && <p className="mt-6 text-sm text-muted">Sources<CiteLinks ids={s.cite} /></p>}
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <button type="button" disabled={i === 0} onClick={() => go(-1)} className="rounded border border-line px-5 py-2.5 disabled:opacity-30">← Previous</button>
        <p className="hidden text-xs text-muted sm:block">Use the ← → arrow keys</p>
        <button type="button" disabled={i === slides.length - 1} onClick={() => go(1)} className="rounded bg-gold px-5 py-2.5 font-semibold text-ink disabled:opacity-30">Next →</button>
      </div>
    </div>
  );
}
