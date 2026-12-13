import { AnimatePresence, motion } from 'framer-motion';
import { useScrollState } from '../../hooks/useScroll';
import { buildDirectWhatsAppUrl } from '../../utils/formatters';

export function WhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function WhatsAppFloatButton() {
  const showAfterHero = useScrollState(480);

  return (
    <AnimatePresence>
      {showAfterHero && (
        <motion.a
          href={buildDirectWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Send direct WhatsApp message to JainLaundry"
          initial={{ opacity: 0, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.94 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#1AA3D9]/55 bg-[#0B1F4B] px-4 py-3 text-xs font-bold tracking-[0.06em] uppercase text-[#FDF9F3] shadow-[0_14px_30px_-10px_rgba(11,31,75,0.45)] transition hover:-translate-y-0.5 hover:bg-[#15316E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3D9] sm:right-6 sm:bottom-6"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1AA3D9] text-[#FDF9F3]">
            <WhatsAppIcon className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline">WhatsApp Direct</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
