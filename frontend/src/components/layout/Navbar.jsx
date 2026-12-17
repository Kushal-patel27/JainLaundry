import { buildDirectWhatsAppUrl } from '../../utils/formatters';
import { WhatsAppIcon } from '../common/WhatsAppFloatButton';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS } from '../../data/navigation';
import { ROUTE_PATHS } from '../../utils/constants';
import { useScrollState } from '../../hooks/useScroll';
import { BrandLogo } from '../common/BrandLogo';
import { ActionButton } from '../common/EditorialPrimitives';

export function Navbar({ onNavigateSection, onNavigatePage }) {
  const scrolled = useScrollState(24);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (item) => {
    setMobileOpen(false);
    if (item.path === ROUTE_PATHS.contact) {
      onNavigatePage(item.path);
      return;
    }
    onNavigateSection(item.sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'border-b border-[#0B1F4B]/12 bg-[#FDF9F3]/95 backdrop-blur-md shadow-[0_6px_24px_-12px_rgba(11,31,75,0.16)]'
          : 'border-b border-[#0B1F4B]/8 bg-[#FDF9F3]/85 backdrop-blur-md'
      }`}
    >
      <div className="w-full flex items-center justify-between px-3 py-2 sm:py-3 sm:px-8 lg:px-12 xl:px-16">
        <BrandLogo onClick={() => { setMobileOpen(false); onNavigateSection('home'); }} />

        {/* Desktop Nav: Home | Services | How It Works | About | Contact */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 min-[56rem]:flex xl:gap-7">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item)}
              className="group relative rounded-full px-2 xl:px-3 py-1.5 text-[13px] font-semibold tracking-[0.04em] text-[#0B1F4B]/85 transition-colors hover:bg-[#BDE6F5]/45 hover:text-[#0B1F4B] cursor-pointer"
            >
              <span>{item.label}</span>
              <span className="absolute inset-x-3 bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#1AA3D9] transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        {/* Primary CTA */}
        <div className="hidden items-center gap-3 min-[56rem]:flex">
          <ActionButton
            variant="primary"
            onClick={() => onNavigateSection('book-pickup')}
            className="px-6 py-2.5 text-xs font-bold tracking-[0.12em] uppercase"
          >
            <span>Book a Pickup</span>
            <span aria-hidden="true" className="text-[#1AA3D9]">
              →
            </span>
          </ActionButton>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 min-[56rem]:hidden">
          <button
            type="button"
            onClick={() => onNavigateSection('book-pickup')}
            className="rounded-full bg-[#0B1F4B] min-h-11 whitespace-nowrap px-3 sm:px-4 py-2 text-xs font-semibold text-[#FDF9F3]"
          >
            Book Pickup
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0B1F4B]/20 bg-[#FDF9F3] text-[#0B1F4B]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 8h16M4 16h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.14 } }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full shadow-lg overflow-hidden border-t border-[#0B1F4B]/12 bg-[#FDF9F3] min-[56rem]:hidden"
          >
            <div className="flex flex-col max-h-[calc(100dvh-64px)] overflow-y-auto gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-3 text-left text-sm font-semibold text-[#0B1F4B] transition hover:bg-[#BDE6F5]/45"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-bold text-[#1AA3D9]">→</span>
                </button>
              ))}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 sm:justify-end border-t border-[#0B1F4B]/10 pt-4">
                <a href={buildDirectWhatsAppUrl()} target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0B1F4B] px-4 text-sm font-bold text-white sm:hidden">
                  <WhatsAppIcon /> WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigatePage('/services');
                  }}
                  className="text-xs font-semibold text-[#1AA3D9]"
                >
                  Upcoming Pages →
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
