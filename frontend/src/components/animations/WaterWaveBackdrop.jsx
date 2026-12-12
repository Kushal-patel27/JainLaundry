import { motion } from 'framer-motion';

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
 * - Step nodes are HTML circles aligned over each card column so they never stretch on wide screens.
 */
export function ContinuousJourneyConnector() {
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
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Crisp true-circle step nodes centered over each card */}
      {nodes.map((step, idx) => (
        <div key={step} className="relative z-10 flex justify-center">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: idx * 0.15 }}
            className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0B1F4B] bg-[#FDF9F3] shadow-sm"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#1AA3D9]" />
          </motion.div>
        </div>
      ))}
    </div>
  );
}
