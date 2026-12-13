import { useEffect, useState } from 'react';
import { Send, Trash2 } from 'lucide-react';

interface WishEntry {
  id: string;
  author: string;
  city: string;
  message: string;
  isCustom?: boolean;
}

const STORAGE_KEY = 'yousra_birthday_wishes_2026';

const INITIAL_WISHES: WishEntry[] = [
  {
    id: 'w-1',
    author: 'Famille & Proches',
    city: 'Casablanca',
    message:
      'Joyeux anniversaire Yousra ! Que le 14 décembre marque le début d’une année bénie, pleine de lumière, de santé et de réussite dans tout ce que tu entreprends.',
  },
  {
    id: 'w-2',
    author: 'Tes amies de Casa',
    city: 'Anfa · Ain Diab',
    message:
      'À notre merveilleuse Yousra : garde toujours ce sourire radieux, ton élégance unique et ta belle énergie. Profite de ta journée comme une véritable reine !',
  },
  {
    id: 'w-3',
    author: 'La petite chatte blanche',
    city: 'En caftan royal',
    message:
      'Miaou d’anniversaire Yousra ! J’ai mis mon plus beau caftan brodé d’or pour danser sur ta chanson préférée et célébrer ta gentillesse.',
  },
];

interface WishesSectionProps {
  onWishAdded: () => void;
}

export default function WishesSection({ onWishAdded }: WishesSectionProps) {
  const [customWishes, setCustomWishes] = useState<WishEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('Casablanca');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customWishes));
    } catch {
      // Ignore storage write errors
    }
  }, [customWishes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedAuthor = author.trim();
    const trimmedMessage = message.trim();

    if (!trimmedAuthor || !trimmedMessage) {
      setFormError('Veuillez renseigner votre prénom et votre message d’anniversaire.');
      return;
    }

    const nextWish: WishEntry = {
      id: `custom-${Date.now()}`,
      author: trimmedAuthor,
      city: city.trim() || 'Casablanca',
      message: trimmedMessage,
      isCustom: true,
    };

    setCustomWishes((prev) => [nextWish, ...prev]);
    setAuthor('');
    setMessage('');
    setFormError('');
    onWishAdded();
  };

  const handleDeleteCustom = (id: string) => {
    setCustomWishes((prev) => prev.filter((w) => w.id !== id));
  };

  const allWishes = [...customWishes, ...INITIAL_WISHES];

  return (
    <section
      id="voeux"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#0E5A46]">
            Livre d’Or · 14 Décembre 2026
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Vœux de Joyeux Anniversaire pour Yousra
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-stone-600">
          Laissez un mot doux pour célébrer l’anniversaire de Yousra et faire s’envoler une
          nouvelle pluie de ballons.
        </p>
      </div>

      {/* Wishes Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {allWishes.map((wish) => (
          <article
            key={wish.id}
            className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-medium tracking-wider uppercase text-stone-500">
                  {wish.city}
                </p>
                {wish.isCustom && (
                  <button
                    type="button"
                    onClick={() => handleDeleteCustom(wish.id)}
                    aria-label="Supprimer ce vœu"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-stone-700">
                « {wish.message} »
              </p>
            </div>

            <p className="mt-5 border-t border-stone-100 pt-3 font-serif text-lg font-medium text-stone-900">
              — {wish.author}
            </p>
          </article>
        ))}
      </div>

      {/* Add Wish Form */}
      <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
        <h3 className="font-serif text-2xl font-semibold text-stone-900">
          Écrire un message à Yousra
        </h3>
        <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="wish-author"
              className="block text-xs font-medium tracking-wider uppercase text-stone-600"
            >
              Votre prénom
            </label>
            <input
              id="wish-author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Ex. Salma, Karim, Maman..."
              maxLength={60}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-stone-300 bg-[#FAF8F4] px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#0E5A46] focus:outline-none focus:ring-1 focus:ring-[#0E5A46]"
            />
          </div>

          <div>
            <label
              htmlFor="wish-city"
              className="block text-xs font-medium tracking-wider uppercase text-stone-600"
            >
              Ville ou lien
            </label>
            <input
              id="wish-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Ex. Casablanca, Rabat, Amie..."
              maxLength={60}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-stone-300 bg-[#FAF8F4] px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#0E5A46] focus:outline-none focus:ring-1 focus:ring-[#0E5A46]"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="wish-message"
              className="block text-xs font-medium tracking-wider uppercase text-stone-600"
            >
              Votre souhait d’anniversaire
            </label>
            <textarea
              id="wish-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Écrivez vos vœux chaleureux pour le 14 décembre 2026..."
              maxLength={320}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#0E5A46] focus:outline-none focus:ring-1 focus:ring-[#0E5A46]"
            />
          </div>

          {formError && (
            <p className="text-xs font-medium text-red-700 sm:col-span-2" role="alert">
              {formError}
            </p>
          )}

          <div className="flex items-center justify-end sm:col-span-2">
            <button
              type="submit"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#0E5A46] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#0A4636] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E5A46] focus-visible:ring-offset-2"
            >
              <Send className="h-4 w-4" />
              Publier mon vœu
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
