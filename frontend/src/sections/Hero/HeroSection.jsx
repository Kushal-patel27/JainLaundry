import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SERVICES_DATA, SUGGESTED_LOCALITIES } from '../../data/services';
import {
  BubblesAndDropletsIllustration,
  FloatingShirtIllustration,
  WashingMachineIllustration,
} from '../../components/animations/GarmentIllustrations';
import { ActionButton } from '../../components/common/EditorialPrimitives';

const CYCLE_MODES = [
  { id: 'wash', label: 'Gentle Wash', hint: 'Water-cushioned agitation' },
  { id: 'steam', label: 'Steam Finish', hint: 'Crisp crease release' },
  { id: 'dry', label: 'Dry Clean', hint: 'Structured fabric care' },
];

export function HeroSection({
  selectedArea,
  onSelectArea,
  onBookPickup,
  onExploreServices,
}) {
  const heroRef = useRef(null);
  const [cycleMode, setCycleMode] = useState('wash');

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const shirtParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const dropletParallaxY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex flex-col justify-between overflow-hidden bg-[#FDF9F3] fresh-grid-bg lg:min-h-[calc(100vh-72px)]"
    >
      <div
        className="pointer-events-none absolute -top-28 right-0 h-[520px] w-[520px] rounded-full water-halo"
        aria-hidden="true"
      />

      <div className="my-auto w-full grid grid-cols-1 items-center gap-10 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:px-12 xl:px-16">
        {/* Left Column: Typography & Locality Selector */}
        <div className="relative z-10 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-[#1AA3D9]/35 bg-[#BDE6F5]/45 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#1AA3D9]" />
              <span className="font-display text-xs font-extrabold tracking-[0.08em] text-[#0B1F4B]">
                JAIN
              </span>
              <span className="h-3 w-px bg-[#0B1F4B]/25" />
              <span className="font-sans-ui text-[10px] font-bold tracking-[0.34em] uppercase text-[#0B1F4B]">
                LAUNDRY
              </span>
            </div>

            <h1 className="font-display mt-5 text-[3rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#0B1F4B] sm:text-[4rem] xl:text-[4.75rem]">
              Care Beyond{' '}
              <span className="relative inline-block text-[#1AA3D9]">
                Clean.
                <svg
                  viewBox="0 0 180 18"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 w-full h-3.5 pointer-events-none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M4 12 C52 3, 118 17, 176 7"
                    stroke="#0B1F4B"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#0B1F4B]/78 sm:text-[1.125rem]">
              Thoughtful laundry and garment care, delivered with convenience.
            </p>
          </motion.div>

          {/* Locality Selector & Pickup CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-2xl"
          >
            <div className="flex flex-col gap-2 rounded-2xl border-2 border-[#0B1F4B]/15 bg-[#FFFDF9] p-2 shadow-[0_14px_34px_-16px_rgba(11,31,75,0.2)] sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center gap-3 px-3 py-2">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#BDE6F5]/65 text-[#0B1F4B]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-[#1AA3D9]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="10" r="2.3" />
                  </svg>
                </div>

                <div className="flex flex-1 flex-col">
                  <label
                    htmlFor="hero-location-input"
                    className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1AA3D9]"
                  >
                    Pickup Locality
                  </label>
                  <input
                    id="hero-location-input"
                    type="text"
                    list="hero-locality-options"
                    value={selectedArea}
                    onChange={(e) => onSelectArea(e.target.value)}
                    placeholder="Select or enter your Ahmedabad area..."
                    className="w-full bg-transparent text-sm font-semibold text-[#0B1F4B] placeholder:font-normal placeholder:text-[#0B1F4B]/45 focus:outline-none"
                  />
                  <datalist id="hero-locality-options">
                    {SUGGESTED_LOCALITIES.map((loc) => (
                      <option key={loc} value={loc} />
                    ))}
                  </datalist>
                </div>
              </div>

              <ActionButton
                variant="primary"
                onClick={onBookPickup}
                className="w-full justify-center px-6 py-3.5 text-xs font-bold tracking-[0.12em] uppercase sm:w-auto"
              >
                <span>Book a Pickup</span>
                <span aria-hidden="true" className="text-[#1AA3D9]">
                  →
                </span>
              </ActionButton>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <button
                type="button"
                onClick={onExploreServices}
                className="group inline-flex items-center gap-2 rounded-full border border-[#0B1F4B]/20 bg-[#FDF9F3] px-4 py-1.5 text-xs font-bold tracking-[0.12em] uppercase text-[#0B1F4B] transition hover:border-[#1AA3D9] hover:bg-[#BDE6F5]/45 cursor-pointer"
              >
                <span>Explore Services</span>
                <span className="text-[#1AA3D9] transition-transform group-hover:translate-y-0.5" aria-hidden="true">
                  ↓
                </span>
              </button>

              <div className="flex flex-wrap items-center gap-1.5">
                {SUGGESTED_LOCALITIES.slice(0, 4).map((loc) => {
                  const shortLabel = loc.replace(', Ahmedabad', '');
                  const isActive = selectedArea === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => onSelectArea(loc)}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                        isActive
                          ? 'bg-[#1AA3D9] text-[#FDF9F3]'
                          : 'bg-[#BDE6F5]/45 text-[#0B1F4B] hover:bg-[#BDE6F5]'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Balanced Interactive Laundry Studio */}
        <div className="relative lg:col-span-6">
          <div className="relative w-full max-w-[660px] lg:ml-auto rounded-[2rem] border border-[#0B1F4B]/12 bg-gradient-to-b from-[#BDE6F5]/40 via-[#FDF9F3] to-[#BDE6F5]/25 p-5 sm:p-7 shadow-[0_24px_60px_-24px_rgba(11,31,75,0.2)]">
            <div className="flex items-center justify-between pb-2">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-[#0B1F4B]">
                <span className="h-2 w-2 rounded-full bg-[#1AA3D9] animate-pulse" />
                Live Cycle Preview
              </span>
              <span className="rounded-full bg-[#0B1F4B] px-3 py-1 text-[10px] font-bold tracking-[0.16em] uppercase text-[#BDE6F5]">
                {CYCLE_MODES.find((c) => c.id === cycleMode)?.hint}
              </span>
            </div>

            <div className="relative">
              <WashingMachineIllustration
                className="relative z-10 mx-auto max-h-[370px] w-full object-contain"
                animate
                mode={cycleMode}
              />

              <motion.div
                style={{ y: shirtParallaxY }}
                className="pointer-events-none absolute top-3 right-1 z-20 hidden w-24 sm:block"
              >
                <div className="rounded-2xl border border-[#0B1F4B]/15 bg-[#FDF9F3]/95 p-2 shadow-md">
                  <FloatingShirtIllustration className="w-full h-auto" animate />
                </div>
              </motion.div>

              <motion.div
                style={{ y: dropletParallaxY }}
                className="pointer-events-none absolute bottom-6 left-1 z-20 hidden w-20 sm:block"
              >
                <div className="rounded-2xl border border-[#1AA3D9]/30 bg-[#FDF9F3]/95 p-1.5 shadow-md">
                  <BubblesAndDropletsIllustration className="w-full h-auto" animate />
                </div>
              </motion.div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 border-t border-[#0B1F4B]/10 pt-3.5">
              {CYCLE_MODES.map((mode) => {
                const active = cycleMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setCycleMode(mode.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-[0.04em] transition cursor-pointer ${
                      active
                        ? 'bg-[#0B1F4B] text-[#FDF9F3] shadow-sm'
                        : 'bg-[#FDF9F3] text-[#0B1F4B] border border-[#0B1F4B]/15 hover:border-[#1AA3D9]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Navy Brand Capability Strip */}
      <div className="border-y border-[#0B1F4B] bg-[#0B1F4B] py-3.5 text-[#FDF9F3]">
        <div className="w-full flex flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 sm:justify-between sm:px-8 lg:px-12 xl:px-16">
          {SERVICES_DATA.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#FDF9F3]/90 transition hover:text-[#1AA3D9] cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#1AA3D9]" />
              <span>{service.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
