import { easeOut } from '../../utils/motion';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICE_CATEGORIES, SERVICES_DATA } from '../../data/services';
import { EditorialSectionHeader } from '../../components/common/EditorialPrimitives';

const serviceIcons = {
  'wash-and-fold': (
    <>
      <rect x="2" y="15" width="20" height="6" rx="3" />
      <rect x="3" y="9" width="18" height="6" rx="3" />
      <rect x="4" y="3" width="16" height="6" rx="3" />
      <path stroke="#1AA3D9" d="M7 6h4m2 6h5M5 18h6" />
    </>
  ),
  'wash-and-iron': (
    <>
      <path d="M8 3 2 6l2 5 3-1v11h10V10l3 1 2-5-6-3H8Z" />
      <path stroke="#1AA3D9" d="M8 3a4 4 0 0 0 8 0m-3 8h2" />
    </>
  ),
  'steam-ironing': (
    <>
      <path d="M2 16c1-5 5-8 11-8h6l3 8H2Zm17-8-1.5-4H9" />
      <path stroke="#1AA3D9" d="m7 19-1 2m6-2v2m5-2 1 2" />
    </>
  ),
  'dry-cleaning': (
    <>
      <path d="M8 3 4 5 2 19l4 1 1-7v8h10v-8l1 7 4-1-2-14-4-2H8Z" />
      <path stroke="#1AA3D9" d="m8 3 4 10 4-10m-4 10v8" />
    </>
  ),
  'premium-garment-care': (
    <>
      <path d="M8 7a2.5 2.5 0 1 1 4 2l-1.5 1v2L2 18a1 1 0 0 0 1 2h17a1 1 0 0 0 .6-1.8L10.5 12" />
      <path stroke="#1AA3D9" d="m18.5 3 1 3.5L23 8l-3.5 1.5-1 3.5-1-3.5L14 8l3.5-1.5Z" />
    </>
  ),
  'pickup-and-delivery': (
    <>
      <path d="M4 17H2V5h12v12H8m6 0h1m4 0h3v-5l-3-4h-5m0 4h8" />
      <g stroke="#1AA3D9">
        <circle cx="6" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
      </g>
    </>
  ),
};

function ServiceLineIcon({ serviceId, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="#0B1F4B"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {serviceIcons[serviceId]}
    </svg>
  );
}

export function ServicesSection({ onSelectServiceForPickup }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);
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
    <section
      id="services"
      className="scroll-mt-[72px] overflow-hidden border-b border-[#0B1F4B]/12 bg-[#FDF9F3] pt-12 pb-16 sm:pt-16 sm:pb-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Top Row: Editorial Header + Search & Category Tabs */}
        <div className="flex flex-col justify-between gap-5 sm:gap-8 min-[56rem]:flex-row min-[56rem]:items-end">
          <EditorialSectionHeader
            kicker="Service Discovery"
            title="Every garment gets the wash & finish it belongs in."
            subtitle="Filter by care category or search for what you are sending—from everyday cotton folds to structured dry cleaning."
            wide
          />

          <div className="w-full min-[56rem]:max-w-sm xl:max-w-md space-y-4">
            <div className="flex items-center gap-3 rounded-md border border-[#0B1F4B]/20 bg-[#FFFDF9] px-3.5 py-2.5 transition-colors focus-within:border-[#0B1F4B]">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0 text-[#0B1F4B]/55"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services"
                aria-label="Search garment care services"
                className="w-full bg-transparent text-sm text-[#0B1F4B] placeholder:text-[#0B1F4B]/45 focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter by service category"
              value={activeCategory}
              onChange={(event) => setActiveCategory(event.target.value)}
              className="min-h-12 w-full rounded-md border border-[#0B1F4B]/20 bg-[#FFFDF9] px-3 text-[#0B1F4B] sm:hidden"
            >
              {SERVICE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category === 'All' ? 'All services' : category}
                </option>
              ))}
            </select>
            <div
              className="hidden sm:flex flex-wrap gap-x-4 gap-y-1 border-b border-[#0B1F4B]/12 lg:justify-end"
              role="tablist"
              aria-label="Service categories"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`relative min-h-11 lg:min-h-0 lg:pb-2.5 text-[13px] font-semibold tracking-[0.04em] transition-colors cursor-pointer ${
                      selected
                        ? 'text-[#0B1F4B]'
                        : 'text-[#0B1F4B]/55 hover:text-[#0B1F4B]'
                    }`}
                  >
                    {category}
                    {selected && (
                      <span className="absolute inset-x-0 -bottom-px h-[2px] bg-[#1AA3D9]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Two-Column Editorial Explorer */}
        <div className="mt-5 sm:mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Column: Service Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            {filteredServices.length === 0 ? (
              <div className="rounded-lg border border-[#0B1F4B]/15 bg-[#FFFDF9] p-8 text-center">
                <p className="font-display text-xl font-bold text-[#0B1F4B]">
                  No matching services found
                </p>
                <p className="mt-2 text-sm text-[#0B1F4B]/70">
                  Clear your search or switch back to all care categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-5 rounded-md bg-[#0B1F4B] px-5 py-2.5 text-xs font-semibold tracking-[0.06em] uppercase text-[#FDF9F3] transition-colors hover:bg-[#15316E] cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredServices.map((service) => {
                const expanded = expandedId === service.id;
                const isActive = activeService.id === service.id;
                return (
                  <motion.div
                    key={service.id}
                    layout="position"
                    layoutDependency={filteredServices}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: easeOut }}
                    onPointerEnter={(event) => {
                      if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 1024px)').matches) {
                        setActiveServiceId(service.id);
                      }
                    }}
                    className={`group relative rounded-lg border transition-[background-color,border-color,box-shadow] duration-200 max-lg:has-[[aria-expanded=false]]:shadow-none max-lg:has-[[aria-expanded=false]]:border-[#0B1F4B]/10 ${
                      isActive
                        ? 'border-[#0B1F4B]/30 shadow-[inset_3px_0_0_#1AA3D9] bg-[#FFFDF9]'
                        : 'border-[#0B1F4B]/10 bg-[#FFFDF9]/60 hover:border-[#0B1F4B]/25 hover:bg-[#FFFDF9]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={service.id}
                      onClick={() => {
                        setActiveServiceId(service.id);
                        if (!window.matchMedia('(min-width: 1024px)').matches) {
                          setExpandedId(expanded ? null : service.id);
                        }
                      }}
                      className="flex w-full items-center justify-between gap-2 p-3.5 text-left sm:gap-4 sm:px-5 sm:py-4 cursor-pointer"
                    >
                      <div className="flex items-start gap-3 sm:gap-4">
                        <div
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            isActive
                              ? 'border-[#0B1F4B]/20 bg-[#FDF9F3]'
                              : 'border-[#0B1F4B]/10 bg-[#FDF9F3]/70'
                          }`}
                        >
                          <ServiceLineIcon
                            serviceId={service.id}
                            className="h-6 w-6"
                          />
                        </div>

                        <div>
                          <div className="flex flex-wrap items-baseline gap-2.5">
                            <span
                              className={`hidden lg:inline font-sans-ui text-xs font-bold tabular-nums ${
                                isActive ? 'text-[#1AA3D9]' : 'text-[#0B1F4B]/45'
                              }`}
                            >
                              {service.number}
                            </span>
                            <h3 className="font-display text-base font-bold text-[#0B1F4B] sm:text-[17px]">
                              {service.name}
                            </h3>
                            <span className="hidden lg:inline text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0B1F4B]/50">
                              {service.category}
                            </span>
                          </div>
                          <p className="mt-1 text-[13px] leading-relaxed text-[#0B1F4B]/70 sm:text-[13px]">
                            {service.tagline}
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`hidden lg:block shrink-0 text-sm transition-all ${
                          isActive
                            ? 'translate-x-0.5 text-[#1AA3D9]'
                            : 'text-[#0B1F4B]/30 group-hover:translate-x-0.5 group-hover:text-[#0B1F4B]/70'
                        }`}
                      >
                        →
                      </span>
                      <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 shrink-0 lg:hidden" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                        <path d="M2 8h12" />
                        <path d="M8 2v12" className={expanded ? "opacity-0 transition-opacity" : "transition-opacity"} />
                      </svg>
                    </button>
                    <div id={service.id} inert={!expanded} className="service-details">
                      <div className="min-h-0 overflow-hidden">
                        <div className="mx-4 space-y-3 border-t border-[#0B1F4B]/10 py-4">
                          <p className="text-sm leading-relaxed text-[#0B1F4B]/80">
                            {service.description}
                          </p>
                          <ul className="space-y-1.5">
                            {service.careNotes.map((note) => (
                              <li
                                key={note}
                                className="flex items-center gap-2 text-xs font-medium text-[#0B1F4B]/80"
                              >
                                <span className="text-[#1AA3D9]" aria-hidden="true">
                                  —
                                </span>
                                <span>{note}</span>
                              </li>
                            ))}
                          </ul>
                          <button type="button" onClick={() => onSelectServiceForPickup(service.name)}
                            className="min-h-12 w-full rounded-xl bg-[#0B1F4B] px-3 py-3 text-sm font-semibold text-white">
                            Book {service.name} →
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Right Column: Editorial Service Specification */}
          <div className="relative hidden lg:col-span-7 lg:flex">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.article
                key={activeService.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ duration: 0.22, ease: easeOut }}
                className="flex w-full flex-col justify-between rounded-lg border border-[#0B1F4B]/15 bg-[#FFFDF9] p-9 xl:p-11"
              >
                <div className="flex items-center justify-between border-b border-[#0B1F4B]/10 pb-5">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#0B1F4B]/60 tabular-nums">
                    Service {activeService.number}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1AA3D9]">
                    {activeService.category}
                  </span>
                </div>

                <div className="my-8 flex flex-1 items-center gap-8 xl:gap-10">
                  <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-lg border border-[#0B1F4B]/10 bg-[#FDF9F3]">
                    <ServiceLineIcon
                      serviceId={activeService.id}
                      className="h-20 w-20"
                    />
                  </div>

                  <div className="flex-1 space-y-3.5">
                    <h3 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-[#0B1F4B] xl:text-4xl">
                      {activeService.name}
                    </h3>
                    <p className="text-base font-semibold text-[#1AA3D9]">
                      {activeService.tagline}
                    </p>
                    <p className="max-w-xl text-[15px] leading-relaxed text-[#0B1F4B]/78">
                      {activeService.description}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="border-t border-[#0B1F4B]/10 pt-5">
                    <p className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#0B1F4B]/50">
                      Included Care Standards
                    </p>
                    <div className="mt-3 grid grid-cols-3 gap-4">
                      {activeService.careNotes.map((note) => (
                        <div
                          key={note}
                          className="border-l border-[#1AA3D9]/50 pl-3 text-xs font-medium leading-snug text-[#0B1F4B]/85"
                        >
                          {note}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#0B1F4B]/10 pt-6">
                    <span className="text-xs font-medium text-[#0B1F4B]/60">
                      Ready for doorstep collection
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectServiceForPickup(activeService.name)}
                      className="inline-flex items-center gap-2.5 rounded-md bg-[#0B1F4B] px-5 py-3 text-xs font-semibold tracking-[0.08em] uppercase text-[#FDF9F3] transition-colors hover:bg-[#15316E] cursor-pointer"
                    >
                      <span>Select for Pickup</span>
                      <span aria-hidden="true" className="text-[#1AA3D9]">
                        →
                      </span>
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
