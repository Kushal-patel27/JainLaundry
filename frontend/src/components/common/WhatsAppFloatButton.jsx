import { AnimatePresence, motion } from 'framer-motion';
import { useScrollState } from '../../hooks/useScroll';
import { buildDirectWhatsAppUrl } from '../../utils/formatters';

export function WhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42Zm-8.46 18.32h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.73.98 1-3.64-.24-.37a9.88 9.88 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.47-4.45 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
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
          className="fixed right-4 bottom-4 z-40 hidden sm:inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#1AA3D9]/55 bg-[#0B1F4B] text-[#FDF9F3] shadow-[0_14px_30px_-10px_rgba(11,31,75,0.45)] transition hover:-translate-y-0.5 hover:bg-[#15316E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3D9] sm:right-6 sm:bottom-6"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1AA3D9] text-[#FDF9F3]">
            <WhatsAppIcon className="h-4 w-4" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
