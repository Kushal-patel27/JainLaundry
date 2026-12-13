import { motion } from 'framer-motion';
import { BRAND, CONTACT } from '../../utils/constants';
import { buildDirectWhatsAppUrl } from '../../utils/formatters';
import { BrandLogo } from '../../components/common/BrandLogo';
import { ActionButton } from '../../components/common/EditorialPrimitives';
import { WhatsAppIcon } from '../../components/common/WhatsAppFloatButton';
import { WaterWaveBackdrop } from '../../components/animations/WaterWaveBackdrop';

export function FinalBrandStatementSection({ onBookPickup, onNavigatePage }) {
  return (
    <section
      id="contact"
      className="scroll-mt-16 relative overflow-hidden bg-[#0B1F4B] pt-24 pb-36 text-[#FDF9F3] sm:pt-32 sm:pb-44"
    >
      <div className="relative z-10 w-full flex flex-col items-center px-5 text-center sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <BrandLogo variant="navy-plaque" />

          <h2 className="font-display mt-10 text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#FDF9F3] sm:text-5xl lg:text-[3.5rem]">
            {BRAND.finalStatement}
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#BDE6F5]/90 sm:text-base">
            From daily folded essentials to crisp steam finishing, JainLaundry brings fresh water
            care and trusted garment handling right to your doorstep.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <ActionButton variant="ghostIvory" onClick={onBookPickup}>
              <span>Schedule a Pickup</span>
              <span aria-hidden="true">→</span>
            </ActionButton>
            <ActionButton
              variant="cyan"
              href={buildDirectWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Direct</span>
            </ActionButton>
            <button
              type="button"
              onClick={() => onNavigatePage('/contact')}
              className="rounded-full border border-[#BDE6F5]/40 px-6 py-3.5 text-sm font-semibold text-[#FDF9F3] transition hover:border-[#1AA3D9] hover:text-[#BDE6F5] cursor-pointer"
            >
              Contact Details
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#BDE6F5]/90">
            <a
              href={CONTACT.phoneHref}
              className="font-semibold transition hover:text-[#FDF9F3]"
            >
              {CONTACT.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-[#1AA3D9]">•</span>
            <a
              href={CONTACT.emailHref}
              className="font-semibold transition hover:text-[#FDF9F3]"
            >
              {CONTACT.email}
            </a>
          </div>
        </motion.div>
      </div>

      <WaterWaveBackdrop />
    </section>
  );
}
