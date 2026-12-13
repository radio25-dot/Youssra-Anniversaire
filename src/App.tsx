import { useCallback, useEffect, useState } from 'react';
import BalloonsLayer from './components/BalloonsLayer';
import DancingCatPlayer from './components/DancingCatPlayer';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import WishesSection from './components/WishesSection';
import YousraPresentation from './components/YousraPresentation';

export default function App() {
  const [burstCount, setBurstCount] = useState(1); // Launch welcoming burst on load
  const [playTrigger, setPlayTrigger] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleReleaseBalloons = useCallback(() => {
    setBurstCount((c) => c + 1);
    showToast('Joyeux anniversaire Yousra ! Des ballons s’envolent vers Casablanca.');
  }, [showToast]);

  const handleListenClick = useCallback(() => {
    const el = document.getElementById('lecteur');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setPlayTrigger((t) => t + 1);
  }, []);

  const handleCandlesBlown = useCallback(() => {
    setBurstCount((c) => c + 1);
    showToast('Vœu enregistré ! Que cette nouvelle année soit merveilleuse, Yousra.');
  }, [showToast]);

  const handleWishAdded = useCallback(() => {
    setBurstCount((c) => c + 1);
    showToast('Merci ! Votre message d’anniversaire pour Yousra a été ajouté.');
  }, [showToast]);

  return (
    <div className="relative min-h-screen bg-[#FAF8F4] text-stone-900 selection:bg-[#0E5A46] selection:text-white">
      <Navbar onReleaseBalloons={handleReleaseBalloons} />

      <BalloonsLayer
        burstCount={burstCount}
        onBalloonPop={(wish) => showToast(wish)}
      />

      <main>
        <HeroSection
          onListenClick={handleListenClick}
          onReleaseBalloons={handleReleaseBalloons}
        />

        <DancingCatPlayer externalPlayTrigger={playTrigger} />

        <YousraPresentation onCandlesBlown={handleCandlesBlown} />

        <WishesSection onWishAdded={handleWishAdded} />
      </main>

      <Footer onReleaseBalloons={handleReleaseBalloons} />

      {/* Subtle non-blocking toast for popped balloons / wishes */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-md rounded-xl border border-[#0E5A46]/25 bg-[#0E5A46] px-4 py-3 text-center text-sm font-medium text-white shadow-lg sm:left-auto"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
