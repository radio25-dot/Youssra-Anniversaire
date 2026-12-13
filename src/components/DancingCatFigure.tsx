import { motion } from 'motion/react';

export type OutfitTheme = 'emerald' | 'ruby' | 'pearl';

interface DancingCatFigureProps {
  isPlaying: boolean;
  outfit: OutfitTheme;
  danceMode: 'chaabi' | 'valse';
}

const OUTFIT_COLORS: Record<
  OutfitTheme,
  {
    dressPrimary: string;
    dressSecondary: string;
    dressHighlight: string;
    goldTrim: string;
    gem: string;
    label: string;
  }
> = {
  emerald: {
    dressPrimary: '#0E5A46',
    dressSecondary: '#083B2D',
    dressHighlight: '#1B7B61',
    goldTrim: '#D6AE52',
    gem: '#F4E2B8',
    label: 'Caftan Émeraude & Or',
  },
  ruby: {
    dressPrimary: '#8F1D36',
    dressSecondary: '#5F1122',
    dressHighlight: '#B62D4B',
    goldTrim: '#DFB658',
    gem: '#FFF1D0',
    label: 'Takchita Rubis Impérial',
  },
  pearl: {
    dressPrimary: '#24476E',
    dressSecondary: '#162E4A',
    dressHighlight: '#366598',
    goldTrim: '#E2BE67',
    gem: '#FFFFFF',
    label: 'Robe Bleu Majorelle & Perles',
  },
};

export default function DancingCatFigure({
  isPlaying,
  outfit,
  danceMode,
}: DancingCatFigureProps) {
  const palette = OUTFIT_COLORS[outfit];
  const beatDuration = danceMode === 'chaabi' ? 0.56 : 0.92;
  const swayAngle = danceMode === 'chaabi' ? 5 : 7;

  return (
    <div className="relative flex flex-col items-center justify-center py-4 select-none">
      {/* Floating musical notes when playing */}
      <div className="pointer-events-none relative h-8 w-full max-w-[260px]" aria-hidden="true">
        {isPlaying && (
          <>
            <motion.span
              initial={{ opacity: 0, y: 12, x: 40 }}
              animate={{ opacity: [0, 1, 0], y: -22, x: 24 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
              className="absolute left-6 top-2 font-serif text-xl font-bold text-[#C59B43]"
            >
              ♪
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 14, x: 0 }}
              animate={{ opacity: [0, 1, 0], y: -26, x: 14 }}
              transition={{ duration: 2.1, repeat: Infinity, delay: 0.6, ease: 'easeOut' }}
              className="absolute right-8 top-1 font-serif text-2xl font-bold text-[#0E5A46]"
            >
              ♫
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: [0, 0.9, 0], y: -20 }}
              transition={{ duration: 1.6, repeat: Infinity, delay: 1.1, ease: 'easeOut' }}
              className="absolute left-1/2 top-0 font-serif text-lg font-bold text-[#C59B43]"
            >
              ♪
            </motion.span>
          </>
        )}
      </div>

      {/* Articulated Dancing White Cat wearing a Moroccan Caftan */}
      <motion.svg
        viewBox="0 0 280 310"
        className="h-[250px] w-[230px] sm:h-[290px] sm:w-[270px]"
        role="img"
        aria-label="Jolie chatte blanche habillée d'un caftan marocain brodé d'or en train de danser"
        animate={
          isPlaying
            ? {
                y: [0, -10, 0, -6, 0],
                rotate: [-swayAngle, swayAngle, -swayAngle],
              }
            : { y: 0, rotate: 0 }
        }
        transition={
          isPlaying
            ? {
                y: { duration: beatDuration, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: beatDuration * 2, repeat: Infinity, ease: 'easeInOut' },
              }
            : { duration: 0.35 }
        }
      >
        <defs>
          <radialGradient id="catFurGrad" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#FBF9F5" />
            <stop offset="100%" stopColor="#EAE5DC" />
          </radialGradient>
          <linearGradient id="caftanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.dressHighlight} />
            <stop offset="55%" stopColor={palette.dressPrimary} />
            <stop offset="100%" stopColor={palette.dressSecondary} />
          </linearGradient>
          <radialGradient id="stageShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1C1917" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1C1917" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft floor shadow */}
        <ellipse cx="140" cy="292" rx="74" ry="11" fill="url(#stageShadow)" />

        {/* Fluffy White Tail swishing behind */}
        <motion.g
          style={{ originX: '175px', originY: '235px' }}
          animate={
            isPlaying
              ? { rotate: [-12, 16, -12] }
              : { rotate: [0, 4, 0] }
          }
          transition={{
            duration: isPlaying ? beatDuration * 1.4 : 3.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path
            d="M172 238 C215 232, 244 202, 232 168 C226 150, 206 152, 208 168 C210 184, 195 208, 172 218 Z"
            fill="url(#catFurGrad)"
            stroke="#DDD6CA"
            strokeWidth="1.5"
          />
          <path
            d="M225 162 C233 168, 236 184, 224 202"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
            fill="none"
          />
        </motion.g>

        {/* Little White Dancing Feet peeking beneath the caftan */}
        <motion.g
          animate={
            isPlaying
              ? { y: [0, -5, 0] }
              : { y: 0 }
          }
          transition={{ duration: beatDuration, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="116" cy="282" rx="15" ry="9" fill="#FFFFFF" stroke="#DDD6CA" strokeWidth="1.3" />
          <ellipse cx="164" cy="282" rx="15" ry="9" fill="#FFFFFF" stroke="#DDD6CA" strokeWidth="1.3" />
          {/* Tiny golden babouche accents */}
          <path d="M104 282 Q116 276 128 282" stroke={palette.goldTrim} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M152 282 Q164 276 176 282" stroke={palette.goldTrim} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </motion.g>

        {/* Magnificent Moroccan Caftan Skirt & Bodice */}
        <motion.g
          style={{ originX: '140px', originY: '165px' }}
          animate={
            isPlaying
              ? { scaleX: [1, 1.04, 0.98, 1], skewX: [-2, 2, -2] }
              : { scaleX: 1, skewX: 0 }
          }
          transition={{ duration: beatDuration * 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Flowing caftan silhouette */}
          <path
            d="M110 148 C102 178, 72 246, 76 272 C108 282, 172 282, 204 272 C208 246, 178 178, 170 148 Z"
            fill="url(#caftanGrad)"
            stroke={palette.goldTrim}
            strokeWidth="2.2"
          />

          {/* Center vertical Sfifa embroidery */}
          <path
            d="M140 144 L140 278"
            stroke={palette.goldTrim}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M140 144 L140 278"
            stroke={palette.dressSecondary}
            strokeWidth="2"
            strokeDasharray="3 5"
          />

          {/* Hem gold embroidery border */}
          <path
            d="M78 265 Q140 276 202 265"
            stroke={palette.goldTrim}
            strokeWidth="3.5"
            fill="none"
          />
          <path
            d="M84 256 Q140 266 196 256"
            stroke={palette.goldTrim}
            strokeWidth="1.2"
            strokeDasharray="4 4"
            fill="none"
          />

          {/* Decorative floral gold motifs on skirt */}
          <circle cx="110" cy="232" r="3" fill={palette.goldTrim} />
          <circle cx="102" cy="240" r="2" fill={palette.gem} />
          <circle cx="118" cy="240" r="2" fill={palette.gem} />
          <circle cx="170" cy="232" r="3" fill={palette.goldTrim} />
          <circle cx="162" cy="240" r="2" fill={palette.gem} />
          <circle cx="178" cy="240" r="2" fill={palette.gem} />

          {/* Ornate Mdamma (Gold & Pearl Waist Belt) */}
          <path
            d="M106 184 Q140 192 174 184 L176 193 Q140 201 104 193 Z"
            fill={palette.goldTrim}
            stroke="#8B691F"
            strokeWidth="1"
          />
          {/* Center brooch jewel on belt */}
          <circle cx="140" cy="191" r="6" fill={palette.dressPrimary} stroke={palette.gem} strokeWidth="2" />
          <circle cx="122" cy="189" r="2.2" fill={palette.gem} />
          <circle cx="158" cy="189" r="2.2" fill={palette.gem} />

          {/* Pearl Necklace */}
          <path
            d="M114 148 Q140 164 166 148"
            stroke={palette.gem}
            strokeWidth="3.5"
            strokeDasharray="1 5.5"
            strokeLinecap="round"
            fill="none"
          />
        </motion.g>

        {/* Left Dancing Arm & White Paw */}
        <motion.g
          style={{ originX: '110px', originY: '160px' }}
          animate={
            isPlaying
              ? { rotate: [-24, 18, -24], y: [0, -4, 0] }
              : { rotate: 0, y: 0 }
          }
          transition={{ duration: beatDuration, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Bell sleeve */}
          <path
            d="M112 154 C92 158, 72 174, 62 192 C70 200, 84 200, 96 186 Z"
            fill="url(#caftanGrad)"
            stroke={palette.goldTrim}
            strokeWidth="2"
          />
          {/* Gold bracelet */}
          <ellipse cx="69" cy="191" rx="8" ry="4" transform="rotate(-38 69 191)" stroke={palette.goldTrim} strokeWidth="2.5" fill="none" />
          {/* Fluffy white paw */}
          <ellipse cx="58" cy="198" rx="12" ry="9" transform="rotate(-25 58 198)" fill="#FFFFFF" stroke="#DDD6CA" strokeWidth="1.4" />
          <circle cx="56" cy="199" r="2.5" fill="#F3B8C0" />
        </motion.g>

        {/* Right Dancing Arm & White Paw */}
        <motion.g
          style={{ originX: '170px', originY: '160px' }}
          animate={
            isPlaying
              ? { rotate: [24, -18, 24], y: [0, -4, 0] }
              : { rotate: 0, y: 0 }
          }
          transition={{ duration: beatDuration, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Bell sleeve */}
          <path
            d="M168 154 C188 158, 208 174, 218 192 C210 200, 196 200, 184 186 Z"
            fill="url(#caftanGrad)"
            stroke={palette.goldTrim}
            strokeWidth="2"
          />
          {/* Gold bracelet */}
          <ellipse cx="211" cy="191" rx="8" ry="4" transform="rotate(38 211 191)" stroke={palette.goldTrim} strokeWidth="2.5" fill="none" />
          {/* Fluffy white paw */}
          <ellipse cx="222" cy="198" rx="12" ry="9" transform="rotate(25 222 198)" fill="#FFFFFF" stroke="#DDD6CA" strokeWidth="1.4" />
          <circle cx="224" cy="199" r="2.5" fill="#F3B8C0" />
        </motion.g>

        {/* Cat Head with Ears, Emerald Eyes, Whiskers & Golden Tiara */}
        <motion.g
          style={{ originX: '140px', originY: '142px' }}
          animate={
            isPlaying
              ? { rotate: [-4, 4, -4], y: [0, -3, 0] }
              : { rotate: [-1, 1, -1] }
          }
          transition={{
            duration: isPlaying ? beatDuration : 3.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Left Ear */}
          <path d="M96 86 L86 42 L120 66 Z" fill="url(#catFurGrad)" stroke="#DDD6CA" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M97 80 L91 52 L114 68 Z" fill="#F4C3C8" />

          {/* Right Ear */}
          <path d="M184 86 L194 42 L160 66 Z" fill="url(#catFurGrad)" stroke="#DDD6CA" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M183 80 L189 52 L166 68 Z" fill="#F4C3C8" />

          {/* Pearl Drop Earrings */}
          <circle cx="88" cy="96" r="3" fill={palette.gem} stroke={palette.goldTrim} strokeWidth="1" />
          <circle cx="192" cy="96" r="3" fill={palette.gem} stroke={palette.goldTrim} strokeWidth="1" />

          {/* Fluffy Face Base */}
          <path
            d="M88 106 C84 76, 108 60, 140 60 C172 60, 196 76, 192 106 C194 128, 174 148, 140 148 C106 148, 86 128, 88 106 Z"
            fill="url(#catFurGrad)"
            stroke="#DDD6CA"
            strokeWidth="1.5"
          />

          {/* Fluffy cheek tufts */}
          <path d="M88 112 Q80 116 86 122" stroke="#DDD6CA" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M192 112 Q200 116 194 122" stroke="#DDD6CA" strokeWidth="1.5" fill="none" strokeLinecap="round" />

          {/* Sparkling Emerald Cat Eyes */}
          <g>
            {/* Left Eye */}
            <ellipse cx="118" cy="102" rx="9" ry="10" fill="#0E5A46" />
            <ellipse cx="118" cy="103" rx="4.5" ry="7" fill="#091E18" />
            <circle cx="115" cy="98" r="2.6" fill="#FFFFFF" />
            <circle cx="121" cy="106" r="1.2" fill="#FFFFFF" />
            {/* Eyelash */}
            <path d="M108 97 Q118 90 128 96" stroke="#1C1917" strokeWidth="1.8" fill="none" strokeLinecap="round" />

            {/* Right Eye */}
            <ellipse cx="162" cy="102" rx="9" ry="10" fill="#0E5A46" />
            <ellipse cx="162" cy="103" rx="4.5" ry="7" fill="#091E18" />
            <circle cx="159" cy="98" r="2.6" fill="#FFFFFF" />
            <circle cx="165" cy="106" r="1.2" fill="#FFFFFF" />
            {/* Eyelash */}
            <path d="M152 96 Q162 90 172 97" stroke="#1C1917" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </g>

          {/* Soft rosy cheeks */}
          <ellipse cx="104" cy="116" rx="7" ry="4" fill="#F2B8BE" opacity="0.55" />
          <ellipse cx="176" cy="116" rx="7" ry="4" fill="#F2B8BE" opacity="0.55" />

          {/* Delicate pink nose & happy smile */}
          <path d="M136 113 L144 113 L140 118 Z" fill="#E88D96" />
          <path
            d="M132 121 Q136 126 140 121 Q144 126 148 121"
            stroke="#57534E"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          />

          {/* Whiskers */}
          <g stroke="#B8B0A4" strokeWidth="1.1" strokeLinecap="round">
            <line x1="98" y1="112" x2="72" y2="108" />
            <line x1="97" y1="118" x2="70" y2="119" />
            <line x1="182" y1="112" x2="208" y2="108" />
            <line x1="183" y1="118" x2="210" y2="119" />
          </g>

          {/* Golden Moroccan Tiara (Taj) with Pearls */}
          <path
            d="M116 64 L123 44 L133 54 L140 36 L147 54 L157 44 L164 64 Z"
            fill={palette.goldTrim}
            stroke="#8B691F"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <circle cx="140" cy="36" r="3" fill={palette.gem} />
          <circle cx="123" cy="44" r="2.2" fill={palette.gem} />
          <circle cx="157" cy="44" r="2.2" fill={palette.gem} />
          <circle cx="140" cy="54" r="3.5" fill={palette.dressPrimary} stroke={palette.gem} strokeWidth="1" />
        </motion.g>
      </motion.svg>

      {/* Subtle status text beneath the cat */}
      <p className="mt-1 text-center text-xs font-medium tracking-wider uppercase text-stone-500">
        {isPlaying ? 'En train de danser pour Yousra' : 'Prête à danser · ' + palette.label}
      </p>
    </div>
  );
}
