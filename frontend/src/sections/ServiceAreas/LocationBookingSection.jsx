import { reveal } from '../../utils/motion';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PICKUP_WINDOWS,
  SERVICES_DATA,
  SUGGESTED_LOCALITIES,
} from '../../data/services';
import { buildDirectWhatsAppUrl, buildWhatsAppRequestUrl } from '../../utils/formatters';
import { CONTACT } from '../../utils/constants';
import { WhatsAppIcon } from '../../components/common/WhatsAppFloatButton';
import { validatePickupRequest } from '../../utils/validators';
import { LaundryBagIllustration } from '../../components/animations/GarmentIllustrations';
import { ActionButton, EditorialSectionHeader } from '../../components/common/EditorialPrimitives';

export function LocationBookingSection({
  selectedArea,
  onSelectArea,
  selectedService,
  onSelectService,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [preferredWindow, setPreferredWindow] = useState(PICKUP_WINDOWS[0]);
  const [garmentNote, setGarmentNote] = useState('');
  const [validationError, setValidationError] = useState(null);

  const whatsAppUrl = buildWhatsAppRequestUrl({
    name: customerName,
    phone: customerPhone,
    area: selectedArea,
    service: selectedService,
    preferredWindow,
    garmentNote,
  });

  const handleWhatsAppClick = (event) => {
    const check = validatePickupRequest({
      name: customerName,
      phone: customerPhone,
      area: selectedArea,
      service: selectedService,
    });
    if (!check.isValid) {
      event.preventDefault();
      setValidationError(
        check.errors.name || check.errors.phone || check.errors.area || check.errors.service,
      );
      return;
    }
    setValidationError(null);
  };

  return (
    <section
      id="book-pickup"
      className="scroll-mt-16 overflow-hidden border-b border-[#0B1F4B]/12 bg-[#BDE6F5]/30 py-8 sm:py-10 lg:min-h-[calc(100vh-72px)] lg:flex lg:flex-col lg:justify-center lg:py-8"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left: Area Picker & Honest Coordination Note */}
          <div className="contents lg:block lg:col-span-5">
            <EditorialSectionHeader
              kicker="Location & Pickup Request"
              title="Arrange your laundry pickup in seconds."
              subtitle="Select your locality and primary service. Your pickup request opens directly in WhatsApp so our team can confirm availability with you."
            />

            <div className="lg:mt-4 space-y-2">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#0B1F4B]">
                Ahmedabad Pickup Areas
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_LOCALITIES.map((area) => {
                  const active = selectedArea === area;
                  const shortName = area.replace(', Ahmedabad', '');
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => {
                        onSelectArea(area);
                        setValidationError(null);
                      }}
                      className={`min-h-11 rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-[#0B1F4B] text-[#FDF9F3]'
                          : 'border border-[#0B1F4B]/18 bg-[#FDF9F3] text-[#0B1F4B] hover:border-[#1AA3D9]'
                      }`}
                    >
                      {shortName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="order-last lg:mt-4 flex items-center gap-3.5 rounded-2xl border border-[#1AA3D9]/35 bg-[#FDF9F3] p-3.5 shadow-sm">
              <LaundryBagIllustration className="h-14 w-14 shrink-0" />
              <p className="text-xs leading-relaxed text-[#0B1F4B]/80">
                <strong className="font-bold text-[#0B1F4B]">Direct confirmation:</strong>{' '}
                Creating a request prepares your exact garment and locality details for WhatsApp—we
                never pretend an unverified slot is auto-booked.
              </p>
            </div>

            <div className="order-last lg:mt-3 rounded-2xl border border-[#0B1F4B]/14 bg-[#FFFDF9] p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#1AA3D9]">
                    Direct Contact
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#0B1F4B]">
                    <a
                      href={CONTACT.phoneHref}
                      className="inline-flex items-center gap-2 transition hover:text-[#1AA3D9]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1AA3D9]" />
                      <span>{CONTACT.phoneDisplay}</span>
                    </a>
                    <a
                      href={CONTACT.emailHref}
                      className="inline-flex items-center gap-2 transition hover:text-[#1AA3D9]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1AA3D9]" />
                      <span>{CONTACT.email}</span>
                    </a>
                  </div>
                </div>
                <a
                  href={buildDirectWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1AA3D9] px-4 py-2 text-xs font-bold tracking-[0.06em] uppercase text-[#FDF9F3] transition hover:bg-[#1186B5]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>Direct WhatsApp Message</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Crisp Pickup Request Builder */}
          <motion.div
            {...reveal()}
            className="min-w-0 lg:col-span-7"
          >
            <div className="rounded-[1.75rem] border-2 border-[#0B1F4B]/14 bg-[#FDF9F3] p-4 shadow-[0_24px_54px_-24px_rgba(11,31,75,0.22)] sm:p-6 lg:p-7">
              <div className="border-b border-[#0B1F4B]/12 pb-3.5">
                <span className="font-display text-xl font-bold text-[#0B1F4B] sm:text-2xl">
                  Schedule Your Pickup
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[11px] font-bold tracking-[0.18em] uppercase text-[#0B1F4B]/70"
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setValidationError(null);
                    }}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full rounded-xl border border-[#0B1F4B]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm font-medium text-[#0B1F4B] placeholder:text-[#0B1F4B]/40 focus:border-[#1AA3D9] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[11px] font-bold tracking-[0.18em] uppercase text-[#0B1F4B]/70"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      setValidationError(null);
                    }}
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full rounded-xl border border-[#0B1F4B]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm font-medium text-[#0B1F4B] placeholder:text-[#0B1F4B]/40 focus:border-[#1AA3D9] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-area"
                    className="block text-[11px] font-bold tracking-[0.18em] uppercase text-[#0B1F4B]/70"
                  >
                    Ahmedabad Locality / Area
                  </label>
                  <input
                    id="booking-area"
                    type="text"
                    list="booking-ahmedabad-areas"
                    value={selectedArea}
                    onChange={(e) => {
                      onSelectArea(e.target.value);
                      setValidationError(null);
                    }}
                    placeholder="Area, society or landmark"
                    className="mt-1.5 w-full rounded-xl border border-[#0B1F4B]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm font-medium text-[#0B1F4B] placeholder:text-[#0B1F4B]/40 focus:border-[#1AA3D9] focus:outline-none"
                  />
                  <datalist id="booking-ahmedabad-areas">
                    {SUGGESTED_LOCALITIES.map((loc) => (
                      <option key={loc} value={loc} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-[11px] font-bold tracking-[0.18em] uppercase text-[#0B1F4B]/70"
                  >
                    Primary Service
                  </label>
                  <select
                    id="booking-service"
                    value={selectedService}
                    onChange={(e) => {
                      onSelectService(e.target.value);
                      setValidationError(null);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-[#0B1F4B]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm font-medium text-[#0B1F4B] focus:border-[#1AA3D9] focus:outline-none"
                  >
                    {SERVICES_DATA.map((service) => (
                      <option key={service.id} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-window"
                    className="block text-[11px] font-bold tracking-[0.18em] uppercase text-[#0B1F4B]/70"
                  >
                    Preferred Pickup Window
                  </label>
                  <select
                    id="booking-window"
                    value={preferredWindow}
                    onChange={(e) => setPreferredWindow(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0B1F4B]/20 bg-[#FFFDF9] px-3.5 py-2.5 text-sm font-medium text-[#0B1F4B] focus:border-[#1AA3D9] focus:outline-none"
                  >
                    {PICKUP_WINDOWS.map((win) => (
                      <option key={win} value={win}>
                        {win}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-notes"
                    className="block text-[11px] font-bold tracking-[0.18em] uppercase text-[#0B1F4B]/70"
                  >
                    Garment Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={garmentNote}
                    onChange={(e) => setGarmentNote(e.target.value)}
                    placeholder="E.g. 2 formal shirts for steam press, 1 silk saree for dry cleaning..."
                    className="mt-1.5 w-full rounded-xl border border-[#0B1F4B]/20 bg-[#FFFDF9] px-3.5 py-2 text-sm font-medium text-[#0B1F4B] placeholder:text-[#0B1F4B]/40 focus:border-[#1AA3D9] focus:outline-none"
                  />
                </div>
              </div>

              {validationError && (
                <p className="mt-3 text-xs font-semibold text-[#b42318]" role="alert">
                  {validationError}
                </p>
              )}

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ActionButton
                  variant="cyan"
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="justify-center"
                >
                  <span>Continue to WhatsApp Request</span>
                  <span aria-hidden="true">→</span>
                </ActionButton>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
