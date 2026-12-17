import { motion } from 'framer-motion';
import { SERVICES_DATA, SUGGESTED_LOCALITIES } from '../../data/services';
import { ActionButton } from '../../components/common/EditorialPrimitives';
import { CareCycleVisualisation } from './CareCycleVisualisation';

export function HeroSection({
  selectedArea,
  onSelectArea,
  onBookPickup,
  onExploreServices,
}) {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-between overflow-hidden bg-[#FDF9F3] fresh-grid-bg lg:landscape:min-h-[calc(100svh-72px)]"
    >
      <div className="my-auto w-full grid grid-cols-1 items-center gap-7 px-4 py-7 sm:px-8 sm:py-12 min-[56rem]:grid-cols-[1.12fr_1fr] min-[56rem]:gap-6 xl:grid-cols-2 xl:gap-12 lg:px-12 xl:px-16">
        {/* Left Column: Typography & Locality Selector */}
        <div className="relative z-10 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-baseline gap-2">
              <span className="font-display text-sm font-extrabold tracking-[0.12em] text-[#0B1F4B] sm:text-base">
                JAIN
              </span>
              <span className="font-sans-ui text-sm font-semibold tracking-[0.2em] text-[#0B1F4B] sm:text-base">
                LAUNDRY
              </span>
            </div>

            <h1 className="font-display mt-3.5 text-[clamp(2.25rem,10.8vw,3.25rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0B1F4B] sm:text-[3.75rem] min-[56rem]:text-[clamp(3rem,5.6vw,3.75rem)] xl:text-[4.25rem]">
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

            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-[#0B1F4B]/78 sm:text-lg">
              Thoughtful laundry and garment care, delivered with convenience.
            </p>
          </motion.div>

          {/* Locality Selector & Pickup CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 sm:mt-8 max-w-2xl"
          >
            <div className="flex flex-col gap-2 rounded-2xl border-2 border-[#0B1F4B]/15 bg-[#FFFDF9] p-2 shadow-[0_14px_34px_-16px_rgba(11,31,75,0.2)] sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2 min-[56rem]:max-xl:gap-2 min-[56rem]:max-xl:px-1">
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

                <div className="flex min-w-0 flex-1 flex-col">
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
                    placeholder="Enter your area"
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
                className="w-full justify-center px-6 min-[56rem]:max-xl:px-3 py-3.5 text-xs font-bold tracking-[0.12em] uppercase sm:w-auto"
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
                className="group min-h-11 inline-flex items-center gap-2 rounded-full border border-[#0B1F4B]/20 bg-[#FDF9F3] px-4 py-1.5 text-xs font-bold tracking-[0.12em] uppercase text-[#0B1F4B] transition hover:border-[#1AA3D9] hover:bg-[#BDE6F5]/45 cursor-pointer"
              >
                <span>Explore Services</span>
                <span className="text-[#1AA3D9] transition-transform group-hover:translate-y-0.5" aria-hidden="true">
                  ↓
                </span>
              </button>

              <div className="grid w-full grid-cols-2 gap-1.5 min-[390px]:flex min-[390px]:w-auto min-[390px]:flex-wrap min-[390px]:items-center">
                {SUGGESTED_LOCALITIES.slice(0, 4).map((loc) => {
                  const shortLabel = loc.replace(', Ahmedabad', '');
                  const isActive = selectedArea === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => onSelectArea(loc)}
                      className={`min-h-10 rounded-full px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer ${isActive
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

        {/* Right Column: Care Cycle Visualisation */}
        <div className="relative min-w-0">
          <CareCycleVisualisation />
        </div>
      </div>

      {/* Navy Brand Capability Strip */}
      <div className="border-y border-[#0B1F4B] bg-[#0B1F4B] py-3.5 text-[#FDF9F3]">
        <div className="w-full flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 sm:grid sm:grid-cols-3 sm:px-8 min-[56rem]:flex min-[56rem]:justify-between min-[56rem]:gap-x-2 lg:px-12 xl:px-16">
          {SERVICES_DATA.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center justify-center gap-2 text-xs font-semibold tracking-wide min-[56rem]:max-xl:text-[11px] xl:tracking-[0.14em] uppercase text-[#FDF9F3]/90 transition hover:text-[#1AA3D9] cursor-pointer"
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
