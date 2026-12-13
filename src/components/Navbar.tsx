import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onReleaseBalloons: () => void;
}

const NAV_LINKS = [
  { href: '#presentation', label: 'Présentation' },
  { href: '#lecteur', label: 'Chatte & Musique' },
  { href: '#dedicace', label: 'Dédicace' },
  { href: '#voeux', label: 'Vœux' },
];

export default function Navbar({ onReleaseBalloons }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF8F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E5A46] rounded-sm"
        >
          Yousra
        </a>

        {/* Zone 2: Clean single-line text nav links (desktop & tablet) */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#0E5A46] hover:underline hover:underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E5A46] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ compact mobile menu button) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReleaseBalloons}
            className="min-h-[40px] cursor-pointer rounded-lg bg-[#0E5A46] px-4 py-2 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0A4636] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E5A46] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
          >
            Lâcher des ballons
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-800 transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E5A46]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down links */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="border-t border-stone-200 bg-[#FAF8F4] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200/60 hover:text-[#0E5A46]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
