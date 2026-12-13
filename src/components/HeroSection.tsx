import { useEffect, useState } from 'react';
import { Music, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onListenClick: () => void;
  onReleaseBalloons: () => void;
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthdayToday: boolean;
}

// Target: December 14, 2026 at 00:00 Casablanca time (UTC+1)
const TARGET_TIMESTAMP = new Date('2026-12-14T00:00:00+01:00').getTime();

function computeCountdown(): CountdownState {
  const now = Date.now();
  const diff = TARGET_TIMESTAMP - now;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthdayToday: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isBirthdayToday: false };
}

function padTwo(n: number): string {
  return n.toString().padStart(2, '0');
}

export default function HeroSection({ onListenClick, onReleaseBalloons }: HeroSectionProps) {
  const [countdown, setCountdown] = useState<CountdownState>(computeCountdown);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="top" className="relative z-10 mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8 lg:pt-16">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Typographic hierarchy */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            {/* Unboxed metadata line */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-widest uppercase text-[#0E5A46]">
              <span>14 Décembre 2026</span>
              <span aria-hidden="true">·</span>
              <span>Casablanca, Maroc</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Joyeux Anniversaire, Yousra
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-700 sm:text-lg">
              Demain, 14 décembre 2026, Casablanca s’illumine pour célébrer une femme marocaine
              exceptionnelle. Entre la brise de l’Atlantique, l’élégance des traditions et votre
              tendresse pour les chats, cette page vous est entièrement dédiée.
            </p>

            {/* Live countdown to Dec 14, 2026 */}
            <div className="mt-7 border-y border-stone-200 py-5">
              {countdown.isBirthdayToday ? (
                <div className="flex items-center gap-3 text-[#0E5A46]">
                  <Sparkles className="h-5 w-5 shrink-0" />
                  <p className="font-serif text-2xl font-semibold">
                    C’est le grand jour — Joyeux anniversaire Yousra !
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-stone-500">
                    Compte à rebours jusqu’au 14 décembre 2026
                  </p>
                  <div className="mt-3 grid grid-cols-4 gap-3 sm:max-w-md">
                    {[
                      { label: 'Jours', value: countdown.days },
                      { label: 'Heures', value: countdown.hours },
                      { label: 'Minutes', value: countdown.minutes },
                      { label: 'Secondes', value: countdown.seconds },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-center"
                      >
                        <div className="font-mono text-2xl font-medium tabular-nums text-stone-900 sm:text-3xl">
                          {padTwo(item.value)}
                        </div>
                        <div className="mt-0.5 text-[11px] font-medium tracking-wider uppercase text-stone-500">
                          {item.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Primary Action & Secondary Link */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onListenClick}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-lg bg-[#0E5A46] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0A4636] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E5A46] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
            >
              <Music className="h-4 w-4" />
              Écouter « Youssra 3roussa »
            </button>

            <button
              type="button"
              onClick={onReleaseBalloons}
              className="inline-flex min-h-[46px] cursor-pointer items-center rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E5A46]"
            >
              Envoyer des ballons
            </button>
          </div>
        </div>

        {/* Right Column: Editorial visual matching split height */}
        <div className="lg:col-span-6">
          <figure className="flex h-full flex-col">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-stone-200 bg-[#F2EEE6]">
              {!imgError ? (
                <img
                  src="/src/assets/images/casablanca_golden_archway_1797182571969.jpg"
                  alt="Cour lumineuse à Casablanca donnant sur l'océan Atlantique au coucher du soleil, ornée d'arches marocaines et de roses blanches"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full min-h-[280px] w-full object-cover sm:min-h-[360px] lg:min-h-[440px]"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#F2EEE6] to-[#E5DFD3] p-8 text-center">
                  <span className="font-serif text-3xl text-[#0E5A46]">Casablanca</span>
                  <span className="mt-2 text-sm text-stone-600">
                    Lumière dorée sur l’Atlantique
                  </span>
                </div>
              )}
            </div>
            <figcaption className="mt-2.5 font-serif text-xs italic text-stone-500">
              Fig. 1 — Lumière dorée sur Casablanca, la ville blanche au bord de l’Atlantique.
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Full-width 4-column editorial summary strip below hero split */}
      <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-stone-200 py-6 md:grid-cols-4">
        <div>
          <dt className="text-xs font-medium tracking-wider uppercase text-stone-500">
            Célébration
          </dt>
          <dd className="mt-1 font-serif text-xl font-medium text-stone-900">
            14 Décembre 2026
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium tracking-wider uppercase text-stone-500">
            Ville de cœur
          </dt>
          <dd className="mt-1 font-serif text-xl font-medium text-stone-900">
            Casablanca, Maroc
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium tracking-wider uppercase text-stone-500">
            Chanson dédiée
          </dt>
          <dd className="mt-1 font-serif text-xl font-medium text-stone-900">
            Youssra 3roussa
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium tracking-wider uppercase text-stone-500">
            Compagne d’honneur
          </dt>
          <dd className="mt-1 font-serif text-xl font-medium text-stone-900">
            Chatte blanche en caftan
          </dd>
        </div>
      </dl>
    </section>
  );
}
