import { useEffect, useRef, useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import DancingCatFigure, { type OutfitTheme } from './DancingCatFigure';

export const YOUSRA_AUDIO_URL =
  'https://ia601506.us.archive.org/15/items/youssra-3roussa/Youssra%203roussa.mp3';

interface DancingCatPlayerProps {
  externalPlayTrigger: number;
  onPlayStateChange?: (playing: boolean) => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export default function DancingCatPlayer({
  externalPlayTrigger,
  onPlayStateChange,
}: DancingCatPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [outfit, setOutfit] = useState<OutfitTheme>('emerald');
  const [danceMode, setDanceMode] = useState<'chaabi' | 'valse'>('chaabi');
  const [portraitError, setPortraitError] = useState(false);

  // Sync volume & mute to audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  // Trigger play when Hero CTA is clicked
  useEffect(() => {
    if (externalPlayTrigger === 0) return;
    const audio = audioRef.current;
    if (!audio) return;
    setHasError(false);
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        onPlayStateChange?.(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [externalPlayTrigger, onPlayStateChange]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      onPlayStateChange?.(false);
    } else {
      setHasError(false);
      setIsLoading(true);
      try {
        await audio.play();
        setIsPlaying(true);
        onPlayStateChange?.(true);
      } catch {
        setHasError(true);
        setIsPlaying(false);
        onPlayStateChange?.(false);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleRestart = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setCurrentTime(0);
    if (!isPlaying) {
      try {
        await audio.play();
        setIsPlaying(true);
        onPlayStateChange?.(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="lecteur"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      {/* Hidden native audio element without forced crossOrigin so archive.org streams cleanly */}
      <audio
        ref={audioRef}
        src={YOUSRA_AUDIO_URL}
        preload="metadata"
        onLoadStart={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          setIsLoading(false);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setIsPlaying(false);
          onPlayStateChange?.(false);
        }}
        onError={() => {
          setIsLoading(false);
          setIsPlaying(false);
          setHasError(true);
          onPlayStateChange?.(false);
        }}
      />

      {/* Section Heading */}
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#0E5A46]">
            Hommage musical · Passion des chats
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            La Chatte Blanche &amp; Sa Chanson d’Anniversaire
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-stone-600">
          Parce que Yousra adore les chats, cette jolie chatte blanche vêtue d’un caftan royal
          danse au rythme de « Youssra 3roussa ».
        </p>
      </div>

      {/* Main Player & Stage Container */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left / Center Stage: Dancing White Cat + Outfit Controls */}
          <div className="flex flex-col justify-between border-b border-stone-200 bg-gradient-to-b from-[#FAF8F4] to-[#F2EEE6] p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium tracking-wider uppercase text-stone-500">
                Scène animée · Tenue de gala
              </span>

              {/* Dance Rhythm Segmented Control */}
              <div
                role="group"
                aria-label="Style de danse"
                className="flex items-center gap-1 rounded-lg bg-stone-200/70 p-1"
              >
                <button
                  type="button"
                  onClick={() => setDanceMode('chaabi')}
                  className={`min-h-[34px] cursor-pointer rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    danceMode === 'chaabi'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Rythme Chaâbi
                </button>
                <button
                  type="button"
                  onClick={() => setDanceMode('valse')}
                  className={`min-h-[34px] cursor-pointer rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    danceMode === 'valse'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Valse Douce
                </button>
              </div>
            </div>

            {/* Animated Dancing White Cat */}
            <DancingCatFigure
              isPlaying={isPlaying}
              outfit={outfit}
              danceMode={danceMode}
            />

            {/* Outfit Switcher */}
            <div className="mt-2 flex flex-col items-center gap-2 border-t border-stone-200/80 pt-4 sm:flex-row sm:justify-between">
              <span className="text-xs font-medium text-stone-600">
                Choisir la tenue de fête :
              </span>
              <div className="flex flex-wrap justify-center gap-1.5">
                {[
                  { id: 'emerald' as const, label: 'Caftan Émeraude' },
                  { id: 'ruby' as const, label: 'Takchita Rubis' },
                  { id: 'pearl' as const, label: 'Robe Majorelle' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setOutfit(item.id)}
                    className={`min-h-[36px] cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      outfit === item.id
                        ? 'border-[#0E5A46] bg-[#0E5A46] text-white'
                        : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Audio Console + Framed Illustrated Portrait */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            {/* Illustrated Portrait Card */}
            <div className="flex items-center gap-4">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-stone-200 bg-[#F2EEE6] sm:h-28 sm:w-28">
                {!portraitError ? (
                  <img
                    src="/src/assets/images/white_cat_caftan_portrait_1797182571843.jpg"
                    alt="Portrait illustré d'une chatte blanche élégante en caftan marocain émeraude brodé d'or"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0E5A46]/10 text-xs font-medium text-[#0E5A46]">
                    Chatte Royale
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-wider uppercase text-[#0E5A46]">
                  Lecture audio
                </p>
                <h3 className="mt-1 truncate font-serif text-2xl font-semibold text-stone-900">
                  Youssra 3roussa
                </h3>
                <p className="mt-1 text-xs text-stone-500">
                  Dédicace musicale · 14 Décembre 2026
                </p>
              </div>
            </div>

            {/* Subtle animated soundbars when playing */}
            <div className="my-6 flex h-10 items-end justify-center gap-1.5" aria-hidden="true">
              {[0.45, 0.85, 0.6, 1, 0.72, 0.9, 0.5, 0.8, 0.65, 0.95, 0.55, 0.75].map(
                (heightFactor, idx) => (
                  <motion.span
                    key={idx}
                    animate={
                      isPlaying
                        ? {
                            scaleY: [0.3, heightFactor, 0.45, heightFactor * 0.85, 0.3],
                          }
                        : { scaleY: 0.2 }
                    }
                    transition={
                      isPlaying
                        ? {
                            duration: 0.75 + (idx % 4) * 0.15,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: idx * 0.06,
                          }
                        : { duration: 0.2 }
                    }
                    style={{ originY: 1, height: '36px' }}
                    className={`w-1.5 rounded-full ${
                      isPlaying
                        ? idx % 3 === 0
                          ? 'bg-[#C59B43]'
                          : 'bg-[#0E5A46]'
                        : 'bg-stone-200'
                    }`}
                  />
                )
              )}
            </div>

            {/* Playback Progress & Controls */}
            <div>
              {/* Scrubbing slider */}
              <div className="space-y-1.5">
                <label htmlFor="audio-progress" className="sr-only">
                  Progression de la chanson
                </label>
                <div className="relative flex items-center">
                  <input
                    id="audio-progress"
                    type="range"
                    min={0}
                    max={duration || 100}
                    step={0.5}
                    value={currentTime}
                    onChange={handleSeek}
                    disabled={!duration}
                    aria-label="Avancer ou reculer dans la chanson"
                    className="casa-slider w-full"
                    style={{
                      background: `linear-gradient(to right, #0E5A46 ${progressPercent}%, #E5E0D8 ${progressPercent}%)`,
                      borderRadius: '9999px',
                      height: '6px',
                    }}
                  />
                </div>
                <div className="flex items-center justify-between font-mono text-xs tabular-nums text-stone-500">
                  <span>{formatTime(currentTime)}</span>
                  <span>{duration > 0 ? formatTime(duration) : '--:--'}</span>
                </div>
              </div>

              {/* Main Buttons Row */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="inline-flex min-h-[48px] min-w-[144px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0E5A46] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#0A4636] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E5A46] focus-visible:ring-offset-2"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-4 w-4 fill-current" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" />
                        {isLoading ? 'Chargement...' : 'Écouter'}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    title="Recommencer la chanson"
                    aria-label="Recommencer la chanson"
                    className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E5A46]"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>

                {/* Volume control */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                    className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                  <label htmlFor="audio-volume" className="sr-only">
                    Volume
                  </label>
                  <input
                    id="audio-volume"
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setVolume(v);
                      if (v > 0 && isMuted) setIsMuted(false);
                    }}
                    className="casa-slider w-20 sm:w-24"
                  />
                </div>
              </div>

              {/* Error Recovery Notice */}
              {hasError && (
                <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <div>
                    <p>
                      La lecture directe a été bloquée par votre navigateur ou réseau.
                    </p>
                    <a
                      href={YOUSRA_AUDIO_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 font-medium underline hover:text-amber-950"
                    >
                      Ouvrir le fichier MP3 directement
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
