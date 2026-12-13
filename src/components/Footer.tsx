interface FooterProps {
  onReleaseBalloons: () => void;
}

export default function Footer({ onReleaseBalloons }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-stone-200 bg-[#F2EEE6]/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-serif text-xl font-semibold text-stone-900">
            Joyeux Anniversaire Yousra
          </p>
          <p className="mt-0.5 text-xs text-stone-600">
            14 Décembre 2026 · Casablanca, Maroc
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-stone-600">
          <a href="#top" className="hover:text-[#0E5A46] hover:underline">
            Haut de page
          </a>
          <a href="#lecteur" className="hover:text-[#0E5A46] hover:underline">
            Chatte &amp; Musique
          </a>
          <button
            type="button"
            onClick={onReleaseBalloons}
            className="cursor-pointer font-medium text-[#0E5A46] hover:underline"
          >
            Relancer les ballons
          </button>
        </div>
      </div>
    </footer>
  );
}
