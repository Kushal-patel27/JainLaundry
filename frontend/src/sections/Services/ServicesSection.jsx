import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICE_CATEGORIES, SERVICES_DATA } from '../../data/services';
import {
  DeliveryProcessIllustration,
  FloatingShirtIllustration,
  FoldedGarmentsIllustration,
  SteamIronIllustration,
  WashingDrumIllustration,
  WashingMachineIllustration,
} from '../../components/animations/GarmentIllustrations';
import { EditorialSectionHeader } from '../../components/common/EditorialPrimitives';

function renderServiceIllustration(key, sizeClass = 'w-40 h-40') {
  switch (key) {
    case 'foldedGarments':
      return <FoldedGarmentsIllustration className={sizeClass} />;
    case 'floatingShirt':
      return <FloatingShirtIllustration className={sizeClass} />;
    case 'steamIron':
      return <SteamIronIllustration className={sizeClass} />;
    case 'washingDrum':
      return <WashingDrumIllustration className={sizeClass} />;
    case 'washingMachine':
      return <WashingMachineIllustration className={sizeClass} animate={false} />;
    case 'deliveryProcess':
      return <DeliveryProcessIllustration className={sizeClass} />;
    default:
      return <FoldedGarmentsIllustration className={sizeClass} />;
  }
}

export function ServicesSection({ onSelectServiceForPickup }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeServiceId, setActiveServiceId] = useState(SERVICES_DATA[0].id);

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SERVICES_DATA.filter((service) => {
      const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
      const matchesQuery =
        !query ||
        service.name.toLowerCase().includes(query) ||
        service.tagline.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query) ||
        service.careNotes.some((n) => n.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const activeService =
    filteredServices.find((s) => s.id === activeServiceId) ||
    filteredServices[0] ||
    SERVICES_DATA[0];

  return (
    <section id="services" className="scroll-mt-[72px] overflow-hidden border-b border-[#0B1F4B]/12 bg-[#FDF9F3] pt-10 pb-14 sm:pt-12 sm:pb-16">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Top Row: Aligned Edge-to-Edge Header + Search & Category Discovery */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <EditorialSectionHeader
            kicker="Service Discovery"
            title="Every garment gets the wash & finish it belongs in."
            subtitle="Filter by care category or search for what you are sending—from everyday cotton folds to structured dry cleaning."
            wide
          />

          <div className="w-full lg:max-w-lg space-y-3">
            <div className="flex items-center gap-3 rounded-full border-2 border-[#0B1F4B]/15 bg-[#FFFDF9] px-4 py-2.5 focus-within:border-[#1AA3D9]">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-[#1AA3D9]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Wash & Iron, Steam, Silk..."
                aria-label="Search garment care services"
                className="w-full bg-transparent text-sm font-medium text-[#0B1F4B] placeholder:text-[#0B1F4B]/45 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 lg:justify-end" role="tablist" aria-label="Service categories">
              {SERVICE_CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                      selected
                        ? 'bg-[#0B1F4B] text-[#FDF9F3]'
                        : 'bg-[#BDE6F5]/45 text-[#0B1F4B] hover:bg-[#BDE6F5]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Balanced 5/7 Full-Screen Explorer */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Column: Service Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-2.5">
            {filteredServices.length === 0 ? (
              <div className="rounded-3xl border-2 border-dashed border-[#0B1F4B]/20 bg-[#BDE6F5]/25 p-8 text-center">
                <p className="font-display text-2xl font-bold text-[#0B1F4B]">
                  No matching services found
                </p>
                <p className="mt-2 text-sm text-[#0B1F4B]/75">
                  Clear your search or switch back to all care categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 rounded-full bg-[#0B1F4B] px-5 py-2 text-xs font-bold text-[#FDF9F3] cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredServices.map((service) => {
                const isActive = activeService.id === service.id;
                return (
                  <motion.div
                    key={service.id}
                    layout
                    onMouseEnter={() => setActiveServiceId(service.id)}
                    className={`relative rounded-2xl border transition-all ${
                      isActive
                        ? 'border-[#1AA3D9] bg-[#BDE6F5]/35 shadow-[0_10px_24px_-16px_rgba(11,31,75,0.22)]'
                        : 'border-[#0B1F4B]/12 bg-[#FFFDF9] hover:border-[#1AA3D9]/60 hover:bg-[#BDE6F5]/15'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveServiceId(service.id)}
                      className="flex w-full items-center justify-between gap-4 p-3.5 text-left sm:px-5 sm:py-4 cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border ${
                            isActive
                              ? 'border-[#1AA3D9]/40 bg-[#FDF9F3]'
                              : 'border-[#0B1F4B]/10 bg-[#BDE6F5]/25'
                          }`}
                        >
                          {renderServiceIllustration(service.illustrationKey, 'w-11 h-11')}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-xs font-extrabold text-[#1AA3D9]">
                              {service.number}
                            </span>
                            <h3 className="font-display text-lg font-bold text-[#0B1F4B] sm:text-xl">
                              {service.name}
                            </h3>
                            <span className="rounded-full bg-[#0B1F4B]/8 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase text-[#0B1F4B]">
                              {service.category}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs sm:text-sm text-[#0B1F4B]/75">{service.tagline}</p>

                          {isActive && (
                            <div className="mt-3 space-y-3 border-t border-[#0B1F4B]/10 pt-3 lg:hidden">
                              <p className="text-sm leading-relaxed text-[#0B1F4B]/85">
                                {service.description}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {service.careNotes.map((note) => (
                                  <span
                                    key={note}
                                    className="rounded-full bg-[#FDF9F3] px-3 py-1 text-[11px] font-semibold text-[#0B1F4B] border border-[#0B1F4B]/12"
                                  >
                                    {note}
                                  </span>
                                ))}
                              </div>
                              <span
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onSelectServiceForPickup(service.name);
                                }}
                                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-[#1AA3D9]"
                              >
                                Request {service.name} →
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                          isActive
                            ? 'bg-[#0B1F4B] text-[#FDF9F3]'
                            : 'bg-[#BDE6F5]/45 text-[#0B1F4B]'
                        }`}
                      >
                        →
                      </span>
                    </button>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Right Column: Full-Height Studio Showcase */}
          <div className="hidden lg:col-span-7 lg:flex">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-col justify-between rounded-[2rem] border-2 border-[#0B1F4B]/14 bg-gradient-to-br from-[#BDE6F5]/45 via-[#FDF9F3] to-[#BDE6F5]/25 p-10 shadow-[0_24px_54px_-24px_rgba(11,31,75,0.22)]"
              >
                <div className="flex items-center justify-between border-b border-[#0B1F4B]/12 pb-5">
                  <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#1AA3D9]">
                    Service · {activeService.number}
                  </span>
                  <span className="rounded-full bg-[#0B1F4B] px-4 py-1 text-[11px] font-bold tracking-[0.12em] uppercase text-[#FDF9F3]">
                    {activeService.category}
                  </span>
                </div>

                <div className="my-8 flex flex-1 items-center gap-8">
                  <div className="flex h-60 w-60 shrink-0 items-center justify-center rounded-3xl border border-[#0B1F4B]/12 bg-[#FDF9F3] p-5 shadow-sm">
                    {renderServiceIllustration(activeService.illustrationKey, 'w-48 h-48')}
                  </div>

                  <div className="flex-1 space-y-4">
                    <h3 className="font-display text-4xl font-extrabold text-[#0B1F4B] xl:text-5xl">
                      {activeService.name}
                    </h3>
                    <p className="text-lg font-semibold text-[#1AA3D9]">
                      {activeService.tagline}
                    </p>
                    <p className="text-base leading-relaxed text-[#0B1F4B]/82">
                      {activeService.description}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2.5">
                    {activeService.careNotes.map((note) => (
                      <span
                        key={note}
                        className="inline-flex items-center gap-2 rounded-full border border-[#0B1F4B]/15 bg-[#FDF9F3] px-4 py-2 text-xs font-semibold text-[#0B1F4B]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1AA3D9]" />
                        {note}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[#0B1F4B]/12 pt-6">
                    <span className="text-xs font-semibold text-[#0B1F4B]/65">
                      Ready for doorstep collection
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectServiceForPickup(activeService.name)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B1F4B] px-6 py-3 text-xs font-bold tracking-[0.12em] uppercase text-[#FDF9F3] transition hover:bg-[#1AA3D9] cursor-pointer"
                    >
                      <span>Select for Pickup</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
