import { motion } from 'framer-motion';

const NAVY = '#0B1F4B';
const NAVY_MID = '#173472';
const CYAN = '#1AA3D9';
const LIGHT_BLUE = '#BDE6F5';
const LIGHT_BLUE_SOFT = '#E4F5FC';
const IVORY = '#FDF9F3';

/**
 * 1. Hero & Featured Washing Machine — Crafted directly in the visual DNA of the official
 *    JainLaundry emblem (rounded navy cabinet, dual top dials, cyan cycle pill, J-inspired drum,
 *    animated sloshing Bright Blue water waves, rotating drum paddles, and rising soap bubbles).
 */
export function WashingMachineIllustration({
  className = 'w-full h-auto',
  animate = true,
  mode = 'wash', // 'wash' | 'steam' | 'dry'
}) {
  const spinDuration = mode === 'dry' ? 10 : mode === 'steam' ? 18 : 14;

  return (
    <svg
      viewBox="0 0 560 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="JainLaundry animated front-load washing machine illustration"
    >
      <defs>
        <clipPath id="drum-water-clip">
          <circle cx="292" cy="256" r="76" />
        </clipPath>
      </defs>

      {/* Soft Light Blue water halo behind machine */}
      <circle cx="292" cy="248" r="168" fill={LIGHT_BLUE} fillOpacity="0.34" />
      <ellipse cx="292" cy="404" rx="164" ry="16" fill={LIGHT_BLUE} fillOpacity="0.55" />

      {/* Concentric orbital water ripples */}
      <motion.ellipse
        cx="292"
        cy="262"
        rx="222"
        ry="54"
        stroke={CYAN}
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeDasharray="8 7"
        initial={animate ? { opacity: 0, scale: 0.94 } : false}
        animate={animate ? { opacity: 1, scale: 1 } : false}
        transition={{ duration: 0.9 }}
      />
      <ellipse
        cx="292"
        cy="262"
        rx="190"
        ry="42"
        stroke={NAVY}
        strokeOpacity="0.14"
        strokeWidth="1.2"
      />

      {/* Flowing water supply line from left */}
      <motion.path
        d="M16 220 C62 200, 92 246, 128 228 C148 218, 152 202, 168 202"
        stroke={CYAN}
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={animate ? { pathLength: 0 } : false}
        animate={animate ? { pathLength: 1 } : false}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Main Washing Machine Cabinet (Inspired by Official Logo) */}
      <g>
        {/* Subtle depth shadow offset */}
        <rect x="174" y="88" width="244" height="306" rx="28" fill={LIGHT_BLUE} fillOpacity="0.6" />
        {/* Cabinet body */}
        <rect
          x="166"
          y="80"
          width="244"
          height="306"
          rx="28"
          fill={IVORY}
          stroke={NAVY}
          strokeWidth="5"
        />
        {/* Control Console Top Band */}
        <path
          d="M166 134 H410"
          stroke={NAVY}
          strokeWidth="4"
        />
        <path
          d="M171 108 C171 92 183 84 198 84 H378 C393 84 405 92 405 108 V132 H171 Z"
          fill={LIGHT_BLUE_SOFT}
        />

        {/* Dual Navy Dials + Bright Blue Pill Display (Direct nod to Official Logo) */}
        <circle cx="204" cy="108" r="9.5" fill={NAVY} />
        <circle cx="234" cy="108" r="9.5" fill={NAVY} />
        <circle cx="268" cy="108" r="13" fill={IVORY} stroke={NAVY} strokeWidth="3" />
        <circle cx="268" cy="108" r="4" fill={CYAN} />

        {/* Cyan pill indicator */}
        <rect x="318" y="99" width="66" height="18" rx="9" fill={CYAN} />
        <rect x="328" y="106" width="32" height="4" rx="2" fill={IVORY} />
        <circle cx="371" cy="108" r="2.5" fill={LIGHT_BLUE} />
      </g>

      {/* Drum Outer Ring & Glass Door */}
      <circle cx="292" cy="256" r="88" fill={LIGHT_BLUE_SOFT} stroke={NAVY} strokeWidth="5.5" />
      <circle cx="292" cy="256" r="76" fill={IVORY} stroke={NAVY} strokeWidth="2.5" />

      {/* Sloshing Bright Blue Water inside Drum */}
      <g clipPath="url(#drum-water-clip)">
        <motion.path
          d="M196 254 Q234 236 272 254 T348 254 T424 254 V344 H196 Z"
          fill={LIGHT_BLUE}
          animate={
            animate
              ? { x: [0, -38, 0] }
              : undefined
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M196 266 Q234 250 272 266 T348 266 T424 266 V344 H196 Z"
          fill={CYAN}
          fillOpacity={mode === 'steam' ? 0.55 : 0.92}
          animate={
            animate
              ? { x: [-24, 14, -24] }
              : undefined
          }
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Rotating Drum Paddles */}
        <motion.g
          style={{ transformOrigin: '292px 256px' }}
          animate={animate ? { rotate: 360 } : undefined}
          transition={{ duration: spinDuration, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="292"
            cy="256"
            r="58"
            stroke={NAVY}
            strokeOpacity="0.18"
            strokeWidth="1.5"
            strokeDasharray="6 7"
          />
          <path
            d="M292 192 C304 214 304 232 292 246 C280 232 280 214 292 192 Z"
            fill={IVORY}
            fillOpacity="0.7"
            stroke={NAVY}
            strokeWidth="2"
          />
          <path
            d="M346 286 C320 288 306 276 298 262 C318 258 334 268 346 286 Z"
            fill={IVORY}
            fillOpacity="0.6"
            stroke={NAVY}
            strokeWidth="2"
          />
          <path
            d="M238 286 C250 268 266 258 286 262 C278 276 264 288 238 286 Z"
            fill={IVORY}
            fillOpacity="0.6"
            stroke={NAVY}
            strokeWidth="2"
          />
        </motion.g>

        {/* Steam wisps when in steam mode */}
        {mode === 'steam' && (
          <g stroke={CYAN} strokeWidth="2.2" strokeLinecap="round">
            <path d="M266 244 C260 226 274 214 266 198" className="animate-steam-1" />
            <path d="M294 240 C288 220 304 208 294 192" className="animate-steam-2" />
            <path d="M322 244 C316 226 330 214 322 198" className="animate-steam-3" />
          </g>
        )}
      </g>

      {/* Door Latch Handle on Left of Drum */}
      <rect x="200" y="242" width="14" height="28" rx="6" fill={NAVY} />

      {/* Lower Drain / Filter Panel */}
      <rect x="348" y="346" width="38" height="22" rx="5" fill={LIGHT_BLUE_SOFT} stroke={NAVY} strokeWidth="2.4" />

      {/* Floating Crisp Bubbles Above & Around Machine */}
      <g className={animate ? 'animate-bubble-1' : ''}>
        <circle cx="248" cy="54" r="10" fill={LIGHT_BLUE} fillOpacity="0.7" stroke={CYAN} strokeWidth="2" />
        <circle cx="294" cy="34" r="15" fill={IVORY} stroke={CYAN} strokeWidth="2.2" />
        <circle cx="288" cy="29" r="3" fill={LIGHT_BLUE} />
      </g>
      <g className={animate ? 'animate-bubble-2' : ''}>
        <circle cx="346" cy="52" r="8" fill={CYAN} fillOpacity="0.25" stroke={NAVY} strokeWidth="1.8" />
        <circle cx="446" cy="146" r="11" fill={LIGHT_BLUE} stroke={CYAN} strokeWidth="2" />
        <circle cx="468" cy="186" r="6" fill={CYAN} />
      </g>

      {/* Freshness 4-point sparkle stars */}
      <path
        d="M114 114 Q118 128 132 132 Q118 136 114 150 Q110 136 96 132 Q110 128 114 114 Z"
        fill={CYAN}
      />
      <path
        d="M466 314 Q470 326 482 330 Q470 334 466 346 Q462 334 450 330 Q462 326 466 314 Z"
        fill={NAVY}
        fillOpacity="0.75"
      />
    </svg>
  );
}

/**
 * 2. Rotating Washing Drum — Crisp two-tone drum with sloshing water & orbital ring
 */
export function WashingDrumIllustration({ className = 'w-36 h-36', animate = true }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
      <circle cx="90" cy="90" r="72" fill={LIGHT_BLUE} fillOpacity="0.32" />
      <ellipse cx="90" cy="94" rx="78" ry="26" stroke={CYAN} strokeWidth="1.8" strokeDasharray="5 5" />
      <circle cx="90" cy="90" r="56" fill={IVORY} stroke={NAVY} strokeWidth="4" />
      <circle cx="90" cy="90" r="45" fill={LIGHT_BLUE_SOFT} stroke={NAVY} strokeWidth="2" />

      {/* Sloshing wave */}
      <path d="M47 96 Q68 82 90 96 T133 96 A45 45 0 0 1 47 96 Z" fill={CYAN} fillOpacity="0.88" />
      <path d="M52 88 Q71 76 90 88 T128 88" stroke={LIGHT_BLUE} strokeWidth="3" strokeLinecap="round" />

      <g className={animate ? 'animate-orbit-slow' : ''} style={{ transformOrigin: '90px 90px' }}>
        <circle cx="90" cy="90" r="35" stroke={NAVY} strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="4 6" />
        <circle cx="90" cy="54" r="4" fill={NAVY} />
        <circle cx="121" cy="108" r="4" fill={CYAN} />
        <circle cx="59" cy="108" r="4" fill={NAVY} />
      </g>
    </svg>
  );
}

/**
 * 3. Floating Shirt — Crisp tailored dress shirt on hanger with Light Blue & Navy contrast
 */
export function FloatingShirtIllustration({ className = 'w-36 h-36', animate = true }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
      <circle cx="90" cy="96" r="64" fill={LIGHT_BLUE} fillOpacity="0.35" />
      <g className={animate ? 'animate-float-gentle' : ''}>
        {/* Hanger */}
        <path d="M90 22 C90 15, 99 14, 99 20 C99 24, 90 25, 90 32" stroke={NAVY} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M90 32 L50 50 M90 32 L130 50" stroke={NAVY} strokeWidth="2.4" strokeLinecap="round" />

        {/* Shirt Body */}
        <path
          d="M70 42 L48 52 L30 122 L46 127 L55 78 L55 148 Q90 160 125 148 L125 78 L134 127 L150 122 L132 52 L110 42"
          fill={IVORY}
          stroke={NAVY}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Crisp Light Blue Collar & Cuffs */}
        <path d="M70 42 L90 56 L110 42 Q90 36 70 42 Z" fill={LIGHT_BLUE} stroke={NAVY} strokeWidth="2" />
        <path d="M70 42 L77 62 L90 52 L103 62 L110 42" fill={IVORY} stroke={NAVY} strokeWidth="2.2" strokeLinejoin="round" />
        {/* Placket */}
        <line x1="90" y1="52" x2="90" y2="152" stroke={NAVY} strokeWidth="1.6" />
        <circle cx="90" cy="72" r="2.5" fill={CYAN} />
        <circle cx="90" cy="94" r="2.5" fill={CYAN} />
        <circle cx="90" cy="116" r="2.5" fill={CYAN} />
        <circle cx="90" cy="138" r="2.5" fill={CYAN} />
        {/* Cuffs */}
        <path d="M30 122 L46 127 L44 135 L28 130 Z" fill={LIGHT_BLUE} stroke={NAVY} strokeWidth="2" />
        <path d="M150 122 L134 127 L136 135 L152 130 Z" fill={LIGHT_BLUE} stroke={NAVY} strokeWidth="2" />
      </g>
      <circle cx="34" cy="64" r="5" fill={LIGHT_BLUE} stroke={CYAN} strokeWidth="1.8" className={animate ? 'animate-bubble-1' : ''} />
      <circle cx="146" cy="76" r="6" fill={IVORY} stroke={CYAN} strokeWidth="1.8" className={animate ? 'animate-bubble-2' : ''} />
    </svg>
  );
}

/**
 * 4. Steam Iron — Bold Navy & Cyan steam iron with animated rising steam ribbons
 */
export function SteamIronIllustration({ className = 'w-40 h-36', animate = true }) {
  return (
    <svg viewBox="0 0 200 160" fill="none" className={className} aria-hidden="true">
      <ellipse cx="102" cy="132" rx="74" ry="12" fill={LIGHT_BLUE} fillOpacity="0.45" />

      {/* Rising Steam Clouds & Ribbons */}
      <path d="M58 84 C50 68, 66 56, 56 40 C50 30, 58 20, 62 14" stroke={CYAN} strokeWidth="2.4" strokeLinecap="round" className={animate ? 'animate-steam-1' : ''} />
      <path d="M100 72 C92 56, 110 46, 98 28 C93 20, 100 12, 104 8" stroke={NAVY} strokeOpacity="0.55" strokeWidth="2.2" strokeLinecap="round" className={animate ? 'animate-steam-2' : ''} />
      <path d="M144 82 C138 66, 152 56, 142 42" stroke={CYAN} strokeWidth="2.2" strokeLinecap="round" className={animate ? 'animate-steam-3' : ''} />

      {/* Iron Body */}
      <path
        d="M42 124 L154 124 C159 124, 161 117, 155 109 L132 78 C124 68, 104 64, 78 68 L50 108 C43 116, 40 124, 42 124 Z"
        fill={IVORY}
        stroke={NAVY}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Cyan Water Tank Window */}
      <path d="M58 112 L134 112 L124 96 L72 96 Z" fill={LIGHT_BLUE} stroke={NAVY} strokeWidth="1.8" />
      {/* Soleplate */}
      <path d="M40 124 L156 124 L151 131 L38 131 Z" fill={NAVY} />
      {/* Handle Cutout & Dial */}
      <path d="M74 86 C86 76, 116 76, 126 90 C120 96, 90 96, 74 86 Z" fill={LIGHT_BLUE_SOFT} stroke={NAVY} strokeWidth="2" />
      <circle cx="102" cy="92" r="6" fill={CYAN} stroke={NAVY} strokeWidth="1.8" />
      <path d="M154 96 C172 92, 178 114, 190 116" stroke={NAVY} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 5. Folded Garments — Stacked freshly laundered shirts with crisp Light Blue & Navy folds
 */
export function FoldedGarmentsIllustration({ className = 'w-36 h-36' }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
      <circle cx="90" cy="94" r="66" fill={LIGHT_BLUE} fillOpacity="0.34" />
      {/* Bottom Stack */}
      <rect x="44" y="138" width="92" height="14" rx="4" fill={LIGHT_BLUE} stroke={NAVY} strokeWidth="2.5" />
      <rect x="40" y="122" width="100" height="16" rx="4" fill={CYAN} fillOpacity="0.28" stroke={NAVY} strokeWidth="2.5" />
      {/* Top Folded Shirt */}
      <rect x="44" y="42" width="92" height="84" rx="6" fill={IVORY} stroke={NAVY} strokeWidth="3" />
      {/* Collar */}
      <path d="M64 42 L90 58 L116 42 Q90 32 64 42 Z" fill={LIGHT_BLUE} stroke={NAVY} strokeWidth="2" />
      <path d="M64 42 L74 64 L90 54 L106 64 L116 42" fill={IVORY} stroke={NAVY} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Placket & Buttons */}
      <line x1="90" y1="54" x2="90" y2="126" stroke={NAVY} strokeWidth="1.8" />
      <circle cx="90" cy="76" r="2.5" fill={CYAN} />
      <circle cx="90" cy="98" r="2.5" fill={CYAN} />
      <circle cx="90" cy="116" r="2.5" fill={CYAN} />
      {/* Pocket & Cuff */}
      <path d="M104 76 L124 76 L124 94 L114 99 L104 94 Z" fill={LIGHT_BLUE_SOFT} stroke={NAVY} strokeWidth="1.8" />
      <rect x="48" y="80" width="22" height="30" rx="3" fill={LIGHT_BLUE} stroke={NAVY} strokeWidth="2" />
    </svg>
  );
}

/**
 * 6. Laundry Collection Bag — Navy & Light Blue reusable drawstring laundry bag
 */
export function LaundryBagIllustration({ className = 'w-32 h-32' }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
      <circle cx="80" cy="86" r="58" fill={LIGHT_BLUE} fillOpacity="0.35" />
      <path d="M58 44 Q80 30 102 44 L96 56 L64 56 Z" fill={LIGHT_BLUE} stroke={NAVY} strokeWidth="2.2" />
      <path
        d="M50 52 C38 80, 36 118, 46 136 Q80 146 114 136 C124 118, 122 80, 110 52 Z"
        fill={IVORY}
        stroke={NAVY}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M52 58 Q80 66 108 58" stroke={NAVY} strokeWidth="2.2" />
      <path d="M74 62 C66 74, 62 84, 64 92" stroke={CYAN} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M86 62 C94 74, 98 84, 96 92" stroke={CYAN} strokeWidth="2.4" strokeLinecap="round" />
      {/* Emblem Badge */}
      <rect x="64" y="86" width="32" height="24" rx="5" fill={NAVY} />
      <path d="M72 96 L88 96 M72 102 L82 102" stroke={CYAN} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 7. Delivery Process — Covered garments on hanger with crisp Cyan speed strokes
 */
export function DeliveryProcessIllustration({ className = 'w-36 h-36', animate = true }) {
  return (
    <svg viewBox="0 0 180 160" fill="none" className={className} aria-hidden="true">
      <circle cx="102" cy="86" r="58" fill={LIGHT_BLUE} fillOpacity="0.35" />
      <path d="M12 68 Q40 60 56 66" stroke={CYAN} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M18 86 Q38 82 52 84" stroke={NAVY} strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />

      <g className={animate ? 'animate-float-gentle' : ''}>
        <path d="M102 22 C102 16, 110 16, 110 21 C110 25, 102 26, 102 32" stroke={NAVY} strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M102 32 L64 48 L64 134 Q102 142 140 134 L140 48 Z"
          fill={IVORY}
          stroke={NAVY}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M64 48 L102 64 L140 48" fill={LIGHT_BLUE} fillOpacity="0.7" stroke={NAVY} strokeWidth="2" />
        <rect x="84" y="78" width="36" height="24" rx="4" fill={NAVY} />
        <path d="M92 88 L112 88 M92 94 L106 94" stroke={CYAN} strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * 8. Water Droplets & Bubbles Cluster
 */
export function BubblesAndDropletsIllustration({ className = 'w-24 h-24', animate = true }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <g className={animate ? 'animate-bubble-1' : ''}>
        <path
          d="M52 22 C52 22, 32 48, 32 63 C32 74, 41 82, 52 82 C63 82, 72 74, 72 63 C72 48, 52 22, 52 22 Z"
          fill={LIGHT_BLUE}
          stroke={CYAN}
          strokeWidth="2.4"
        />
        <path d="M44 59 C44 66, 48 70, 53 72" stroke={IVORY} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <circle cx="84" cy="40" r="10" fill={IVORY} stroke={NAVY} strokeWidth="2" className={animate ? 'animate-bubble-2' : ''} />
      <circle cx="88" cy="76" r="6" fill={CYAN} />
      <circle cx="30" cy="34" r="5" stroke={NAVY} strokeOpacity="0.5" strokeWidth="1.8" />
    </svg>
  );
}

/**
 * Hand-drawn Bright Blue water wave underline
 */
export function EditorialWaveUnderline({ className = 'w-44 h-6' }) {
  return (
    <svg viewBox="0 0 220 24" fill="none" className={className} aria-hidden="true">
      <motion.path
        d="M8 14 C56 4, 98 22, 146 12 C176 6, 198 11, 212 13"
        stroke={CYAN}
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
