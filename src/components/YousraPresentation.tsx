import { useState } from 'react';
import { Flame, Sparkles } from 'lucide-react';

interface YousraPresentationProps {
  onCandlesBlown: () => void;
}

export default function YousraPresentation({ onCandlesBlown }: YousraPresentationProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [cakeImgError, setCakeImgError] = useState(false);

  const handleToggleCandles = () => {
    if (candlesLit) {
      setCandlesLit(false);
      onCandlesBlown();
    } else {
      setCandlesLit(true);
    }
  };

  return (
    <>
      {/* Section 1: Presentation of Yousra */}
      <section
        id="presentation"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-20 border-t border-stone-200 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Biography Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-widest uppercase text-[#0E5A46]">
              Portrait · Casablanca, Maroc
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Une femme marocaine lumineuse au cœur de la Ville Blanche
            </h2>

            <div className="mt-6 max-w-prose space-y-5 text-base leading-[1.8] text-stone-700">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#0E5A46]">
                À Casablanca, là où les façades blanches rencontrent la lumière dorée de
                l’Atlantique, Yousra incarne une élégance naturelle faite de générosité, de
                douceur et de joie de vivre. Femme marocaine fière de ses racines et ouverte sur
                le monde, elle illumine chaque moment partagé par son sourire et son attention
                sincère envers ceux qui l’entourent.
              </p>
              <p>
                Passionnée par les chats — et tout particulièrement attendrie par l’allure
                gracieuse des jolies chattes blanches —, Yousra porte en elle cette même
                tendresse apaisante. Demain, <strong>14 décembre 2026</strong>, marque une
                nouvelle année pleine de promesses, de projets accomplis et de beaux matins face
                à la mer.
              </p>
            </div>

            {/* Clean Typographic Attributes (no pill boxes) */}
            <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-stone-200 pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium tracking-wider uppercase text-stone-500">
                  Origine &amp; Esprit
                </dt>
                <dd className="mt-1 text-sm font-medium text-stone-900">
                  Élégance &amp; hospitalité marocaine
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium tracking-wider uppercase text-stone-500">
                  Port d’attache
                </dt>
                <dd className="mt-1 text-sm font-medium text-stone-900">
                  Casablanca, côte atlantique
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium tracking-wider uppercase text-stone-500">
                  Douce passion
                </dt>
                <dd className="mt-1 text-sm font-medium text-stone-900">
                  L’amour infini des chats
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Birthday Cake & Interactive Candles */}
          <div className="lg:col-span-5">
            <figure className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-[#F2EEE6]">
                {!cakeImgError ? (
                  <img
                    src="/src/assets/images/moroccan_birthday_tea_cake_1797182573141.jpg"
                    alt="Table d'anniversaire marocaine à Casablanca avec gâteau artisanal aux bougies dorées et thé à la menthe"
                    referrerPolicy="no-referrer"
                    onError={() => setCakeImgError(true)}
                    className={`aspect-[4/3] w-full object-cover transition-all duration-500 ${
                      candlesLit ? 'brightness-100' : 'brightness-95 contrast-105'
                    }`}
                  />
                ) : (
                  <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#F2EEE6] p-6 text-center">
                    <span className="font-serif text-2xl text-[#0E5A46]">
                      Thé à la menthe &amp; Bougies
                    </span>
                    <span className="mt-1 text-xs text-stone-500">
                      Célébration du 14 décembre 2026
                    </span>
                  </div>
                )}
              </div>

              <figcaption className="mt-2.5 font-serif text-xs italic text-stone-500">
                Fig. 2 — Gâteau d’anniversaire aux figues, pétales de rose et thé à la menthe.
              </figcaption>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4">
                <div>
                  <p className="text-sm font-medium text-stone-900">
                    {candlesLit
                      ? 'Faites un vœu pour cette nouvelle année'
                      : 'Vœu exaucé — Joyeux anniversaire Yousra !'}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500">
                    {candlesLit
                      ? 'Touchez le bouton pour souffler les bougies dorées.'
                      : 'Les bougies sont soufflées et les ballons s’envolent.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleToggleCandles}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    candlesLit
                      ? 'bg-[#0E5A46] text-white hover:bg-[#0A4636]'
                      : 'border border-stone-300 bg-stone-50 text-stone-800 hover:bg-stone-100'
                  }`}
                >
                  {candlesLit ? (
                    <>
                      <Flame className="h-4 w-4" />
                      Souffler les bougies
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Rallumer les bougies
                    </>
                  )}
                </button>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Section 2: Dedicated Birthday Wish Letter ("Dédicace") */}
      <section
        id="dedicace"
        className="relative z-10 mx-auto max-w-4xl scroll-mt-20 px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
      >
        <div className="border-y border-stone-300 py-10 text-center sm:py-14">
          <p className="text-xs font-medium tracking-widest uppercase text-[#0E5A46]">
            Dédicace du 14 Décembre 2026
          </p>

          <blockquote className="mx-auto mt-5 max-w-2xl font-serif text-2xl leading-relaxed italic text-stone-900 sm:text-3xl">
            « Très chère Yousra, je te souhaite un joyeux et merveilleux anniversaire ! Que
            cette nouvelle année t’apporte une santé radieuse, une paix intérieure profonde, des
            succès éclatants à Casablanca et mille instants de bonheur entourée de ceux que tu
            aimes… et de doux ronrons. »
          </blockquote>

          <p className="mt-6 text-sm font-medium text-stone-600">
            Sana saïda Yousra · Avec toute notre affection
          </p>
        </div>
      </section>
    </>
  );
}
