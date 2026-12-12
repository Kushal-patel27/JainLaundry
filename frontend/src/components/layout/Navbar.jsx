import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS } from '../../data/navigation';
import { useScrollState } from '../../hooks/useScroll';
import { BrandLogo } from '../common/BrandLogo';
import { ActionButton } from '../common/EditorialPrimitives';

export function Navbar({ onNavigateSection, onNavigatePage }) {
  const scrolled = useScrollState(24);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (item) => {
    setMobileOpen(false);
    onNavigateSection(item.sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#0B1F4B]/12 bg-[#FDF9F3]/95 backdrop-blur-md shadow-[0_6px_24px_-12px_rgba(11,31,75,0.16)]'
          : 'border-b border-[#0B1F4B]/8 bg-[#FDF9F3]/85 backdrop-blur-sm'
      }`}
    >
      <div className="w-full flex items-center justify-between px-5 py-3 sm:px-8 lg:px-12 xl:px-16">
        <BrandLogo onClick={() => onNavigateSection('home')} />

        {/* Desktop Nav: Home | Services | How It Works | About | Contact */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item)}
              className="group relative rounded-full px-3 py-1.5 text-[13px] font-semibold tracking-[0.04em] text-[#0B1F4B]/85 transition-colors hover:bg-[#BDE6F5]/45 hover:text-[#0B1F4B] cursor-pointer"
            >
              <span>{item.label}</span>
              <span className="absolute inset-x-3 bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#1AA3D9] transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        {/* Primary CTA */}
        <div className="hidden items-center gap-3 lg:flex">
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
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => onNavigateSection('book-pickup')}
            className="rounded-full bg-[#0B1F4B] px-4 py-2 text-xs font-semibold text-[#FDF9F3]"
          >
            Book Pickup
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1F4B]/20 bg-[#FDF9F3] text-[#0B1F4B]"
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
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#0B1F4B]/12 bg-[#FDF9F3] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-5">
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
              <div className="mt-3 flex items-center justify-end border-t border-[#0B1F4B]/10 pt-4">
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
