'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { triPeople } from '@/data/triPeople';
import { REGION_SLUGS } from '@/data/regions';

const PHOTO: Record<string, string> = {
  moro: '/media/basilan/6.jpg',
  lumad: '/media/northern-mindanao/7.jpg',
  settler: '/media/northern-mindanao/2.jpg',
};
const ACCENT: Record<string, string> = { moro: 'var(--color-moro)', lumad: 'var(--color-lumad)', settler: 'var(--color-sky)' };

// Two drifting strips of the site's own credited photos.
const STRIP_A = ['maguindanao-cotabato/3', 'soccsksargen/1', 'zamboanga/1', 'lanao/5', 'davao/1', 'sulu/5', 'caraga/2', 'palawan/1'];
const STRIP_B = ['soccsksargen/3', 'basilan/1', 'northern-mindanao/1', 'davao/5', 'tawi-tawi/1', 'soccsksargen/4', 'lanao/2', 'caraga/5'];

function Strip({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="intro-strip overflow-hidden" aria-hidden>
      <div className={`intro-track flex w-max gap-3 ${reverse ? 'intro-track-rev' : ''}`}>
        {[...items, ...items].map((p, i) => (
          <img key={i} src={`/media/${p}.jpg`} alt="" className="h-28 w-44 shrink-0 rounded-md object-cover sm:h-36 sm:w-56" />
        ))}
      </div>
    </div>
  );
}

/**
 * Welcome screen on the home page: the Tri-People, their groups, and drifting photo strips.
 * A click, tap or any key fades it out. Lives in the layout, so in-site navigation never replays it.
 */
export function Intro() {
  const pathname = usePathname();
  const [open, setOpen] = useState(pathname === '/');
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setLeaving(true);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  if (!open) return null;

  const stats = [
    { n: REGION_SLUGS.length, label: 'story regions' },
    ...triPeople.map((p) => ({ n: p.groups.length, label: `${p.title.split(' (')[0]} groups named` })),
  ];

  return (
    <div
      className={`intro fixed inset-0 z-[80] cursor-pointer overflow-y-auto bg-ink text-text ${leaving ? 'intro-leave' : ''}`}
      role="dialog"
      aria-label="Welcome: the Tri-People of Mindanao"
      onClick={() => setLeaving(true)}
      onAnimationEnd={(e) => leaving && e.target === e.currentTarget && setOpen(false)}
    >
      <noscript><style>{'.intro{display:none}'}</style></noscript>
      <div className="intro-glow pointer-events-none fixed inset-0" />

      <header className="intro-rise relative px-6 pt-[7vh] text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-gold">GEC110 · MSU General Santos · MINSUPALA</p>
        <h1 className="mt-4 font-display text-5xl leading-none sm:text-8xl">Sugilanon <span className="text-gold">sa</span> Kalinaw</h1>
        <p className="mt-2 text-sm italic text-muted">“Stories of peace” in Cebuano</p>
        <p className="mx-auto mt-5 max-w-2xl font-display text-lg sm:text-2xl">
          Mindanao, Sulu and Palawan are home to three peoples who share one land:
          the <em className="text-gold">Tri-People</em>. This is their history, told region by region.
        </p>
      </header>

      <div className="intro-rise relative mt-8 space-y-3" style={{ animationDelay: '.3s' }}>
        <Strip items={STRIP_A} />
        <Strip items={STRIP_B} reverse />
      </div>

      <ul className="relative mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-5 px-6 md:grid-cols-3">
        {triPeople.map((p, i) => (
          <li
            key={p.id}
            className="intro-rise overflow-hidden rounded-xl border border-line bg-surface"
            style={{ animationDelay: `${0.6 + i * 0.2}s`, borderTopColor: ACCENT[p.id], borderTopWidth: 3 }}
          >
            <div className="relative h-56 overflow-hidden">
              <img src={PHOTO[p.id]} alt="" className="intro-drift h-full w-full object-cover" style={{ objectPosition: 'center 25%' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
            </div>
            <div className="space-y-3 p-5 pt-1">
              <p className="text-xs uppercase tracking-[0.25em]" style={{ color: ACCENT[p.id] }}>{p.subtitle}</p>
              <h2 className="font-display text-2xl">{p.title}</h2>
              <p className="text-sm leading-relaxed text-muted">{p.paragraphs[0].text}</p>
              <p className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-text/80">
                {p.groups.slice(0, 6).map((g) => <span key={g}>{g} ·</span>)}
                <span className="text-muted">+{p.groups.length - 6} more</span>
              </p>
            </div>
          </li>
        ))}
      </ul>

      <dl className="intro-rise relative mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-6 px-6 text-center sm:grid-cols-4" style={{ animationDelay: '1.3s' }}>
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="font-display text-4xl text-gold">{s.n}</dt>
            <dd className="mt-1 text-xs uppercase tracking-widest text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>

      <div className="intro-rise relative flex flex-col items-center gap-3 py-12" style={{ animationDelay: '1.6s' }}>
        <button type="button" className="intro-cta rounded-full bg-gold px-8 py-3 font-display text-lg text-ink">Enter the map →</button>
        <p className="text-xs text-muted">or click anywhere · photos: Wikimedia Commons, credited on the About page</p>
      </div>
    </div>
  );
}
