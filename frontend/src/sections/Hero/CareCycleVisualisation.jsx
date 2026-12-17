import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';

const STAGES = [
  {
    id: 'entry',
    number: '01',
    label: 'Entry',
    badge: 'Loading Garments',
    description: 'Sorted garments enter the J-drum',
  },
  {
    id: 'wash',
    number: '02',
    label: 'Wash',
    badge: 'Gentle Agitation',
    description: 'Rotational J-drum wash with soft suds',
  },
  {
    id: 'water',
    number: '03',
    label: 'Water',
    badge: 'Oxygen Cleanse',
    description: 'Fresh water surge & deep fiber rinse',
  },
  {
    id: 'steam',
    number: '04',
    label: 'Steam',
    badge: 'Crease Release',
    description: 'Warm steam lifts creases & refreshes',
  },
  {
    id: 'mark',
    number: '05',
    label: 'Mark',
    badge: 'Care Mark Ready',
    description: 'Ready in the Jain Laundry care mark',
  },
];

const STAGE_DURATION_MS = 2800;

// Official J-drum geometry centered symmetrically inside the cabinet at (230, 250)
const DRUM_CX = 230;
const DRUM_CY = 250;

// Unified closed vector silhouette of the J-drum (flat-top J-stem + circular outer arc + smooth inner taper)
const OFFICIAL_J_DRUM_PATH =
  'M298 164 H332 V250 A102 102 0 1 1 258.1 151.9 L255.1 162.5 A91 91 0 0 0 139 250 C139 293.6 179.7 329 230 329 C267.6 329 298 293.6 298 250 Z';

// Inner aperture inset by 10px so water & animations keep the clean white margin of the official logo
const DRUM_APERTURE_CLIP =
  'M252 172 A81 81 0 0 0 149 250 C149 288 185 319 230 319 C262 319 288 288 288 250 V172 Z';

export function CareCycleVisualisation() {
  const [stageIndex, setStageIndex] = useState(0);
  const [cycleRunKey, setCycleRunKey] = useState(0);
  const container = useRef(null);
  const inView = useInView(container, { margin: '120px 0px' });
  const reduceMotion = useReducedMotion();

  const activeStage = STAGES[stageIndex];

  useEffect(() => {
    if (reduceMotion || !inView) return undefined;

    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % STAGES.length);
    }, STAGE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [cycleRunKey, reduceMotion, inView]);

  const handleSelectStage = (index) => {
    setStageIndex(index);
    setCycleRunKey((prev) => prev + 1);
  };

  const isEntry = activeStage.id === 'entry';
  const isWash = activeStage.id === 'wash';
  const isWater = activeStage.id === 'water';
  const isSteam = activeStage.id === 'steam';
  const isMark = activeStage.id === 'mark';

  // Water vertical offset inside the drum aperture:
  // Entry = empty (95px down), Wash = shallow base (20px), Water = high surge (-26px),
  // Steam = low calm mist base (18px), Mark = signature logo wave position (0px)
  const waterTranslateY = isEntry ? 95 : isWash ? 20 : isWater ? -26 : isSteam ? 18 : 0;

  return (
    <div ref={container} className="w-full max-w-[540px] mx-auto lg:mr-0">
      {/* Header */}
      <div className="mb-3 flex min-h-14 items-center justify-between gap-2 border-b border-[#0B1F4B]/10 pb-3">
        <div>
          <p className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#1AA3D9]">
            Care Cycle Visualisation
          </p>
          <p className="hidden sm:block text-xs font-semibold text-[#0B1F4B]">
            Inside the JainLaundry J-Drum Wash
          </p>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={activeStage.id}
            initial={reduceMotion ? false : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -3 }}
            transition={{ duration: reduceMotion ? 0 : 0.14 }}
            className="inline-flex w-36 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#0B1F4B]/12 bg-[#BDE6F5]/35 px-2.5 py-1 text-[10px] font-bold tracking-[0.1em] uppercase text-[#0B1F4B]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#1AA3D9] animate-pulse" />
            {activeStage.badge}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Centerpiece SVG + Stage Controls */}
      <div className="flex flex-col items-center">
        <div className="relative aspect-[460/420] w-full max-w-[360px]">
          {inView && <svg
            viewBox="0 0 460 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            role="img"
            aria-label={`Jain Laundry garment care cycle: ${activeStage.label}`}
          >
            <defs>
              <clipPath id="jl-drum-aperture">
                <path d={DRUM_APERTURE_CLIP} />
              </clipPath>
              <linearGradient id="jl-finish-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FDF9F3" stopOpacity="0" />
                <stop offset="50%" stopColor="#FDF9F3" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FDF9F3" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="jl-steam-glow" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#BDE6F5" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#FDF9F3" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Architectural registration hairlines & subtle orbit ring */}
            <line
              x1="46"
              y1={DRUM_CY}
              x2="74"
              y2={DRUM_CY}
              stroke="#0B1F4B"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
            <line
              x1="386"
              y1={DRUM_CY}
              x2="414"
              y2={DRUM_CY}
              stroke="#0B1F4B"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
            <motion.circle
              cx={DRUM_CX}
              cy="218"
              r="176"
              stroke={isWater || isMark ? '#1AA3D9' : '#0B1F4B'}
              strokeOpacity={isEntry ? 0.07 : isWater ? 0.2 : isMark ? 0.14 : 0.07}
              strokeWidth="1"
              strokeDasharray={isWash || isWater ? '6 6' : 'none'}
              animate={
                !reduceMotion && (isWash || isWater)
                  ? { rotate: 360 }
                  : { rotate: 0 }
              }
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: `${DRUM_CX}px 218px` }}
            />

            {/* Stage 01 (Entry): Inward guide chevrons beside cabinet */}
            <motion.g
              initial={false}
              animate={{ opacity: isEntry ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.path
                d="M54 238 L66 250 L54 262"
                stroke="#1AA3D9"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={isEntry && !reduceMotion ? { x: [0, 7, 0] } : undefined}
                transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.path
                d="M406 238 L394 250 L406 262"
                stroke="#1AA3D9"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={isEntry && !reduceMotion ? { x: [0, -7, 0] } : undefined}
                transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.g>

            {/* Stage 03 (Water): External fresh water supply arc + floating droplets */}
            <motion.g
              initial={false}
              animate={{ opacity: isWater ? 1 : 0 }}
              transition={{ duration: 0.35 }}
            >
              <motion.path
                d="M32 204 C54 190, 72 220, 96 212"
                stroke="#1AA3D9"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeDasharray="10 10"
                animate={
                  isWater && !reduceMotion
                    ? { strokeDashoffset: [0, -40] }
                    : undefined
                }
                transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }}
              />
              <motion.circle
                cx="392"
                cy="154"
                r="8"
                fill="#BDE6F5"
                stroke="#1AA3D9"
                strokeWidth="2"
                animate={
                  isWater && !reduceMotion
                    ? { y: [6, -12, 6], scale: [0.95, 1.08, 0.95] }
                    : undefined
                }
                transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="412"
                cy="184"
                r="5"
                fill="#1AA3D9"
                animate={
                  isWater && !reduceMotion
                    ? { y: [4, -10, 4], opacity: [0.5, 1, 0.5] }
                    : undefined
                }
                transition={{ duration: 1, delay: 0.25, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.g>

            {/* Stage 04 (Steam): Subtle steam wisps rising above top-right cabinet */}
            <motion.g
              initial={false}
              animate={{ opacity: isSteam ? 1 : 0 }}
              transition={{ duration: 0.35 }}
              stroke="#1AA3D9"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <motion.path
                d="M332 54 C327 42, 338 34, 332 24"
                animate={
                  isSteam && !reduceMotion
                    ? { y: [6, -8], opacity: [0, 0.85, 0] }
                    : undefined
                }
                transition={{ duration: 0.95, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.path
                d="M350 60 C345 48, 356 40, 350 30"
                animate={
                  isSteam && !reduceMotion
                    ? { y: [6, -8], opacity: [0, 0.75, 0] }
                    : undefined
                }
                transition={{ duration: 1, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.g>

            {/* Stage 05 (Mark): Crisp 4-point editorial freshness sparkles */}
            <motion.g
              initial={false}
              animate={{ opacity: isMark ? 1 : 0, scale: isMark ? 1 : 0.6 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: `${DRUM_CX}px 218px` }}
            >
              <motion.path
                d="M66 122 Q70 136 84 140 Q70 144 66 158 Q62 144 48 140 Q62 136 66 122 Z"
                fill="#1AA3D9"
                style={{ transformOrigin: '66px 140px' }}
                animate={
                  isMark && !reduceMotion
                    ? { scale: [0.85, 1.12, 0.85], rotate: [0, 12, 0] }
                    : undefined
                }
                transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.path
                d="M394 298 Q397 308 407 311 Q397 314 394 324 Q391 314 381 311 Q391 308 394 298 Z"
                fill="#0B1F4B"
                style={{ transformOrigin: '394px 311px' }}
                animate={
                  isMark && !reduceMotion
                    ? { scale: [1.05, 0.85, 1.05] }
                    : undefined
                }
                transition={{ duration: 1.25, delay: 0.25, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.g>

            {/* Main Machine Group (subtle agitation tremor during Stage 02 Wash) */}
            <motion.g
              animate={
                isWash && !reduceMotion
                  ? { x: [0, -1.2, 1.2, -0.8, 0.8, 0], y: [0, 0.8, -0.6, 0.6, 0] }
                  : { x: 0, y: 0 }
              }
              transition={
                isWash
                  ? { duration: 0.55, repeat: Infinity, ease: 'linear' }
                  : { duration: 0.25 }
              }
            >
              {/* Official Cabinet Frame (compact ~9:10 proportion matching official logo) */}
              <rect
                x="103.5"
                y="73.5"
                width="253"
                height="279"
                rx="36"
                fill="#FDF9F3"
                stroke="#0B1F4B"
                strokeWidth="15"
              />

              {/* Top Control Bar Divider */}
              <path d="M104 123 H356" stroke="#0B1F4B" strokeWidth="10.5" />

              {/* Inner rounded corner fillets beneath control bar (matching official logo) */}
              <path
                d="M111 128 H131 C118 128 111 135 111 148 Z"
                fill="#0B1F4B"
              />
              <path
                d="M349 128 H329 C342 128 349 135 349 148 Z"
                fill="#0B1F4B"
              />

              {/* Dual Navy Control Dials with Active Selection Ring */}
              <circle
                cx="144"
                cy="99"
                r="14.5"
                stroke="#1AA3D9"
                strokeWidth="2"
                strokeOpacity={isEntry || isWash ? 0.85 : 0}
              />
              <motion.circle
                cx="144"
                cy="99"
                r="10"
                fill="#0B1F4B"
                animate={
                  !reduceMotion && (isEntry || isWash)
                    ? { scale: [1, 1.12, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '144px 99px' }}
              />

              <circle
                cx="180"
                cy="99"
                r="14.5"
                stroke="#1AA3D9"
                strokeWidth="2"
                strokeOpacity={isWater || isSteam ? 0.85 : 0}
              />
              <motion.circle
                cx="180"
                cy="99"
                r="10"
                fill="#0B1F4B"
                animate={
                  !reduceMotion && (isWater || isSteam)
                    ? { scale: [1, 1.12, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '180px 99px' }}
              />

              {/* Top-right Cyan Status Pill */}
              <rect
                x="264"
                y="90"
                width="62"
                height="18"
                rx="9"
                stroke="#1AA3D9"
                strokeWidth="5"
                fill={isSteam || isMark ? '#E4F5FC' : '#FDF9F3'}
              />
              <motion.rect
                x="279"
                y="97"
                width="32"
                height="4"
                rx="2"
                fill="#1AA3D9"
                animate={
                  !reduceMotion
                    ? {
                        width: isEntry ? 12 : isWash ? 18 : isWater ? 24 : isSteam ? 28 : 32,
                        opacity: isMark ? 1 : [0.55, 1, 0.55],
                      }
                    : { width: 32, opacity: 1 }
                }
                transition={{
                  width: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 1.2, repeat: Infinity, ease: 'easeInOut' },
                }}
              />

              {/* Symmetrical Bottom Cutout Gap around the J-Drum Base */}
              <path
                d="M148 310 A102 102 0 0 0 312 310"
                stroke="#FDF9F3"
                strokeWidth="22"
                strokeLinecap="butt"
              />

              {/* Clipped Drum Interior */}
              <g clipPath="url(#jl-drum-aperture)">
                {/* Stage 04 (Steam): Soft radial warm mist glow */}
                <motion.circle
                  cx="218"
                  cy={DRUM_CY}
                  r="82"
                  fill="url(#jl-steam-glow)"
                  initial={false}
                  animate={{ opacity: isSteam ? 1 : 0 }}
                  transition={{ duration: 0.45 }}
                />

                {/* Stage 01 (Entry): Crisp Hanger + Shirt descending cleanly into drum */}
                <AnimatePresence>
                  {isEntry && (
                    <motion.g
                      key={`entry-garment-${cycleRunKey}`}
                      initial={reduceMotion ? false : { y: -84, opacity: 0, scale: 0.86 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: 12, opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: '218px 250px' }}
                    >
                      <path
                        d="M218 196 C218 191, 224 191, 224 195 C224 198, 218 199, 218 203 M218 203 L188 217 M218 203 L248 217"
                        stroke="#0B1F4B"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M201 212 L182 222 L171 262 L186 266 L192 239 L192 292 Q218 300 244 292 L244 239 L250 266 L265 262 L254 222 L235 212 Z"
                        fill="#BDE6F5"
                        fillOpacity="0.62"
                        stroke="#0B1F4B"
                        strokeWidth="2.8"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M201 212 L210 227 L218 220 L226 227 L235 212"
                        fill="#FDF9F3"
                        stroke="#0B1F4B"
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                      />
                      <circle cx="218" cy="240" r="2.3" fill="#1AA3D9" />
                      <circle cx="218" cy="257" r="2.3" fill="#1AA3D9" />
                      <circle cx="218" cy="274" r="2.3" fill="#1AA3D9" />
                    </motion.g>
                  )}
                </AnimatePresence>

                {/* Stage 02 (Wash): Rotating Drum Lifters + Tumbling Garment + Foam Suds */}
                <AnimatePresence>
                  {isWash && (
                    <motion.g
                      key={`wash-action-${cycleRunKey}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <motion.g
                        style={{ transformOrigin: '218px 250px' }}
                        animate={!reduceMotion ? { rotate: 360 } : undefined}
                        transition={{ duration: 1.75, repeat: Infinity, ease: 'linear' }}
                      >
                        <circle
                          cx="218"
                          cy="250"
                          r="62"
                          stroke="#0B1F4B"
                          strokeOpacity="0.4"
                          strokeWidth="1.6"
                          strokeDasharray="5 7"
                        />
                        <path
                          d="M218 184 C225 198, 225 210, 218 220 C211 210, 211 198, 218 184 Z"
                          fill="#BDE6F5"
                          stroke="#0B1F4B"
                          strokeWidth="2"
                        />
                        <path
                          d="M275 283 C258 283, 247 275, 241 263 C256 261, 267 268, 275 283 Z"
                          fill="#BDE6F5"
                          stroke="#0B1F4B"
                          strokeWidth="2"
                        />
                        <path
                          d="M161 283 C169 268, 180 261, 195 263 C189 275, 178 283, 161 283 Z"
                          fill="#BDE6F5"
                          stroke="#0B1F4B"
                          strokeWidth="2"
                        />
                        <circle cx="176" cy="222" r="5" fill="#FDF9F3" stroke="#1AA3D9" strokeWidth="1.8" />
                        <circle cx="258" cy="222" r="4" fill="#BDE6F5" stroke="#1AA3D9" strokeWidth="1.5" />
                        <circle cx="218" cy="302" r="5.5" fill="#FDF9F3" stroke="#1AA3D9" strokeWidth="1.8" />
                      </motion.g>

                      <motion.g
                        style={{ transformOrigin: '218px 250px' }}
                        animate={
                          !reduceMotion
                            ? {
                                rotate: [0, -18, 16, -10, 0],
                                y: [0, -8, 4, -5, 0],
                                x: [0, 6, -6, 4, 0],
                              }
                            : undefined
                        }
                        transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <path
                          d="M200 230 L185 239 L180 264 L192 267 L195 249 L195 280 Q218 286 241 280 L241 249 L244 267 L256 264 L251 239 L236 230 Z"
                          fill="#FDF9F3"
                          fillOpacity="0.92"
                          stroke="#0B1F4B"
                          strokeWidth="2.4"
                          strokeLinejoin="round"
                        />
                      </motion.g>
                    </motion.g>
                  )}
                </AnimatePresence>

                {/* Continuous Official Brand Water Waves (144px exact periodic wavelength) */}
                <motion.g
                  initial={false}
                  animate={{ y: waterTranslateY }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Upper Cyan / Light Blue Wave Crest */}
                  <motion.g
                    animate={!reduceMotion ? { x: [-144, 0] } : undefined}
                    transition={{
                      duration: isWater ? 2.2 : 3.6,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    <path
                      d="M116 254 Q152 232 188 254 T260 254 T332 254 T404 254 T476 254 V350 H116 Z"
                      fill={isMark ? '#1AA3D9' : '#BDE6F5'}
                      fillOpacity={isMark ? 0.92 : isSteam ? 0.4 : 0.65}
                    />
                  </motion.g>

                  {/* Primary Cyan Water Body + Crisp Ivory Separator Ribbon */}
                  <motion.g
                    animate={!reduceMotion ? { x: [0, -144] } : undefined}
                    transition={{
                      duration: isWater ? 1.45 : 2.6,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    <path
                      d="M118 266 Q154 244 190 266 T262 266 T334 266 T406 266 T478 266 V350 H118 Z"
                      fill="#1AA3D9"
                      fillOpacity={isSteam ? 0.58 : 1}
                    />
                    <path
                      d="M118 268 Q154 246 190 268 T262 268 T334 268 T406 268 T478 268"
                      stroke="#FDF9F3"
                      strokeWidth="7.5"
                      fill="none"
                    />
                  </motion.g>
                </motion.g>

                {/* Stage 03 (Water): Abundant Oxygen Cleansing Bubbles Rising Through Water */}
                <AnimatePresence>
                  {isWater && (
                    <motion.g
                      key={`water-bubbles-${cycleRunKey}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {[
                        { cx: 180, cy: 300, r: 5, fill: '#FDF9F3', dur: 1.0, delay: 0 },
                        { cx: 204, cy: 308, r: 3.5, fill: '#BDE6F5', dur: 1.15, delay: 0.18 },
                        { cx: 224, cy: 302, r: 6, fill: '#FDF9F3', dur: 1.05, delay: 0.35 },
                        { cx: 248, cy: 306, r: 4, fill: '#BDE6F5', dur: 0.95, delay: 0.1 },
                        { cx: 266, cy: 290, r: 3.2, fill: '#FDF9F3', dur: 1.1, delay: 0.45 },
                        { cx: 194, cy: 278, r: 4, fill: '#FDF9F3', dur: 0.95, delay: 0.55 },
                      ].map((b, i) => (
                        <motion.circle
                          key={i}
                          cx={b.cx}
                          cy={b.cy}
                          r={b.r}
                          fill={b.fill}
                          fillOpacity="0.9"
                          animate={
                            !reduceMotion
                              ? { y: [8, -62], opacity: [0, 0.95, 0], scale: [0.8, 1.1, 0.9] }
                              : undefined
                          }
                          transition={{
                            duration: b.dur,
                            delay: b.delay,
                            repeat: Infinity,
                            ease: 'easeOut',
                          }}
                        />
                      ))}
                    </motion.g>
                  )}
                </AnimatePresence>

                {/* Stage 04 (Steam): Crisp Shirt Smoothing + Rich Rising Steam Ribbons */}
                <AnimatePresence>
                  {isSteam && (
                    <motion.g
                      key={`steam-stage-${cycleRunKey}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <motion.path
                        d="M203 214 L188 223 L182 252 L193 255 L196 236 L196 269 Q218 276 240 269 L240 236 L243 255 L254 252 L248 223 L233 214 Z"
                        fill="#FDF9F3"
                        fillOpacity="0.88"
                        stroke="#0B1F4B"
                        strokeOpacity="0.38"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        animate={!reduceMotion ? { scaleY: [0.97, 1.02, 0.97] } : undefined}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ transformOrigin: '218px 242px' }}
                      />

                      <g fill="none" strokeLinecap="round">
                        {[
                          { d: 'M176 264 C168 242, 186 226, 176 202', w: 2.5, c: '#1AA3D9', delay: 0 },
                          { d: 'M198 270 C190 244, 208 224, 198 196', w: 3, c: '#1AA3D9', delay: 0.18 },
                          { d: 'M218 266 C210 238, 228 218, 218 188', w: 3.4, c: '#0B1F4B', delay: 0.08 },
                          { d: 'M238 270 C230 244, 248 224, 238 196', w: 3, c: '#1AA3D9', delay: 0.28 },
                          { d: 'M260 264 C252 242, 270 226, 260 202', w: 2.5, c: '#1AA3D9', delay: 0.42 },
                        ].map((s, idx) => (
                          <motion.path
                            key={idx}
                            d={s.d}
                            stroke={s.c}
                            strokeOpacity={s.c === '#0B1F4B' ? 0.45 : 0.9}
                            strokeWidth={s.w}
                            animate={
                              !reduceMotion
                                ? { y: [14, -18], opacity: [0, 0.95, 0] }
                                : undefined
                            }
                            transition={{
                              duration: 1.05,
                              delay: s.delay,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        ))}
                      </g>
                    </motion.g>
                  )}
                </AnimatePresence>

                {/* Stage 05 (Mark): Bright Finish Sheen Sweep Across Drum */}
                <AnimatePresence>
                  {isMark && !reduceMotion && (
                    <motion.rect
                      key={`sheen-${cycleRunKey}-${stageIndex}`}
                      x="120"
                      y="168"
                      width="70"
                      height="160"
                      fill="url(#jl-finish-sheen)"
                      initial={{ x: -75, opacity: 0.95 }}
                      animate={{ x: 210, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </AnimatePresence>
              </g>

              {/* Unified Official JainLaundry J-Drum Silhouette */}
              <path d={OFFICIAL_J_DRUM_PATH} fill="#0B1F4B" />
            </motion.g>
          </svg>}
        </div>

        {/* Stage Status + 5-Stage Loop Bar */}
        <div className="mt-3 w-full max-w-[360px] border-t border-[#0B1F4B]/12 pt-3">
          <div className="flex min-h-5 items-center justify-between gap-2 text-[11px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeStage.id}
                initial={reduceMotion ? false : { opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -3 }}
                transition={{ duration: reduceMotion ? 0 : 0.14 }}
                className="font-medium text-[#0B1F4B]/80"
              >
                <span className="mr-2 font-semibold text-[#1AA3D9]">{activeStage.number}</span>
                {activeStage.description}
              </motion.span>
            </AnimatePresence>
          </div>

          <div
            className="mt-2.5 grid grid-cols-5 gap-1.5"
            role="tablist"
            aria-label="Garment care cycle stages"
          >
            {STAGES.map((stage, index) => {
              const selected = index === stageIndex;
              const completed = index < stageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectStage(index)}
                  className="group flex min-h-11 flex-col justify-center items-start text-left focus:outline-none cursor-pointer"
                >
                  <span className="relative block h-[2px] w-full overflow-hidden bg-[#0B1F4B]/15 group-hover:bg-[#0B1F4B]/30">
                    {completed && <span className="absolute inset-0 bg-[#0B1F4B]/45" />}
                    {selected && (
                      <motion.span
                        key={`progress-${inView}-${cycleRunKey}-${stageIndex}`}
                        className="absolute inset-0 origin-left bg-[#1AA3D9]"
                        initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: reduceMotion || !inView ? 0 : STAGE_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                      />
                    )}
                  </span>
                  <span
                    className={`mt-1.5 text-[11px] sm:text-[10px] font-medium tracking-[0.03em] transition-colors ${
                      selected
                        ? 'text-[#0B1F4B] font-semibold'
                        : completed
                          ? 'text-[#0B1F4B]/70'
                          : 'text-[#0B1F4B]/48 group-hover:text-[#0B1F4B]/78'
                    }`}
                  >
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
