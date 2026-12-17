import { motion, useReducedMotion } from 'framer-motion';

/**
 * Layered animated water-wave backdrop for the Navy Final Brand Statement (Section 8)
 */
export function WaterWaveBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden opacity-60" aria-hidden="true">
      <svg
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        className="h-28 w-[200%] sm:h-36 animate-wave-glide"
      >
        <path
          d="M0 76 Q180 28 360 76 T720 76 T1080 76 T1440 76 V160 H0 Z"
          fill="#1AA3D9"
          fillOpacity="0.22"
        />
        <path
          d="M0 96 Q180 54 360 96 T720 96 T1080 96 T1440 96"
          stroke="#1AA3D9"
          strokeOpacity="0.85"
          strokeWidth="2"
        />
        <path
          d="M0 118 Q180 84 360 118 T720 118 T1080 118 T1440 118"
          stroke="#BDE6F5"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

/**
 * Precision-aligned 4-step wavy journey connector:
 * - Wavy SVG curve spans from col-1 center (12.5%) to col-4 center (87.5%), crossing y=24 at 0%, 33.3%, 66.7%, 100%.
 * - Floating step icons are centered over each card column so they never stretch on wide screens.
 */
function renderTimelineIcon(step) {
  const commonProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className: 'h-7 w-7',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (step) {
    case '01':
      return (
        <svg {...commonProps}>
          <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" stroke="#0B1F4B" strokeWidth="1.9" />
          <path d="M8 2.5v4M16 2.5v4M3 9.5h18" stroke="#0B1F4B" strokeWidth="1.9" />
          <rect x="7" y="12.5" width="3.5" height="3.5" rx="0.8" fill="#1AA3D9" />
          <path d="M13.5 14.25h3.5" stroke="#1AA3D9" strokeWidth="1.9" />
        </svg>
      );
    case '02':
      return (
        <svg {...commonProps}>
          <path d="M2 6.5h11.5v9H2z" stroke="#0B1F4B" strokeWidth="1.9" />
          <path d="M13.5 9.5h4.2l3.3 3.4v2.6h-7.5v-6z" stroke="#0B1F4B" strokeWidth="1.9" />
          <path d="M15.5 11.5h3" stroke="#1AA3D9" strokeWidth="1.9" />
          <circle cx="6.5" cy="17.5" r="2" stroke="#0B1F4B" strokeWidth="1.9" />
          <circle cx="17" cy="17.5" r="2" stroke="#0B1F4B" strokeWidth="1.9" />
          <circle cx="6.5" cy="17.5" r="0.7" fill="#1AA3D9" />
          <circle cx="17" cy="17.5" r="0.7" fill="#1AA3D9" />
        </svg>
      );
    case '03':
      return (
        <svg {...commonProps}>
          <rect x="4" y="2.5" width="16" height="19" rx="2.5" stroke="#0B1F4B" strokeWidth="1.9" />
          <path d="M4 7.5h16" stroke="#0B1F4B" strokeWidth="1.9" />
          <circle cx="8" cy="5" r="0.9" fill="#1AA3D9" />
          <path d="M13.5 5h3" stroke="#1AA3D9" strokeWidth="1.8" />
          <circle cx="12" cy="14.2" r="4.5" stroke="#0B1F4B" strokeWidth="1.9" />
          <path
            d="M8.7 14.4c1-1.1 2.2-1.1 3.3 0s2.3 1.1 3.3 0"
            stroke="#1AA3D9"
            strokeWidth="1.8"
          />
        </svg>
      );
    case '04':
    default:
      return (
        <svg {...commonProps}>
          <path d="M12 2.5 3.5 7v10L12 21.5l3.2-1.7" stroke="#0B1F4B" strokeWidth="1.9" />
          <path d="M20.5 13V7L12 2.5" stroke="#0B1F4B" strokeWidth="1.9" />
          <path d="M3.5 7 12 11.5 20.5 7M12 11.5v10" stroke="#0B1F4B" strokeWidth="1.9" />
          <path d="M7.75 4.75 16.25 9.25" stroke="#1AA3D9" strokeWidth="1.8" />
          <path d="M15.2 18.2l2 2 4-4" stroke="#1AA3D9" strokeWidth="2.1" />
        </svg>
      );
  }
}

export function ContinuousJourneyConnector() {
  const reduceMotion = useReducedMotion();
  const nodes = ['01', '02', '03', '04'];

  return (
    <div className="relative hidden lg:grid lg:grid-cols-4 lg:gap-5 items-center h-12" aria-hidden="true">
      {/* Wavy SVG path connecting col 1 center to col 4 center */}
      <svg
        viewBox="0 0 900 48"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 h-12"
        style={{ left: 'calc(12.5% - 7.5px)', width: 'calc(75% + 15px)' }}
      >
        <motion.path
          d="M0 24 C75 4, 225 44, 300 24 C375 4, 525 44, 600 24 C675 4, 825 44, 900 24"
          stroke="#BDE6F5"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M0 24 C75 4, 225 44, 300 24 C375 4, 525 44, 600 24 C675 4, 825 44, 900 24"
          stroke="#1AA3D9"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
          whileInView={reduceMotion ? undefined : { strokeDashoffset: [0, -24] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
        />
      </svg>

      {/* Floating step icons centered over each card */}
      {nodes.map((step, idx) => (
        <div key={step} className="relative z-10 flex justify-center">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1, y: [0, -2.5, 0] }}
            transition={{
              scale: { duration: 0.45, delay: idx * 0.05 },
              opacity: { duration: 0.45, delay: idx * 0.05 },
              y: { duration: 3, repeat: Infinity, delay: idx * 0.35, ease: 'easeInOut' },
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white"
          >
            {renderTimelineIcon(step)}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
