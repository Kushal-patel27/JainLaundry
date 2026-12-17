import { reveal } from '../../utils/motion';
import { motion } from 'framer-motion';
import { BRAND } from '../../utils/constants';
import { buildDirectWhatsAppUrl } from '../../utils/formatters';
import { BrandLogo } from '../../components/common/BrandLogo';
import { ActionButton } from '../../components/common/EditorialPrimitives';
import { WhatsAppIcon } from '../../components/common/WhatsAppFloatButton';
import { WaterWaveBackdrop } from '../../components/animations/WaterWaveBackdrop';

export function FinalBrandStatementSection({ onBookPickup, onNavigatePage }) {
  return (
    <section
      id="contact"
      className="scroll-mt-16 relative overflow-hidden bg-[#0B1F4B] pt-14 pb-24 text-[#FDF9F3] sm:pt-32 sm:pb-44"
    >
      <div className="relative z-10 w-full flex flex-col items-center px-5 text-center sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          {...reveal()}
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

          <div className="mt-6 flex w-full flex-col sm:w-auto sm:flex-row sm:flex-wrap items-center justify-center gap-4">

            <ActionButton
              variant="cyan"
              href={buildDirectWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </ActionButton>
            <button
              type="button"
              onClick={() => onNavigatePage('/contact')}
              className="rounded-full border border-[#BDE6F5]/40 px-6 py-3.5 text-sm font-semibold text-[#FDF9F3] transition hover:border-[#1AA3D9] hover:text-[#BDE6F5] cursor-pointer"
            >
              Contact Details
            </button>
          </div>
        </motion.div>
      </div>

      <WaterWaveBackdrop />
    </section>
  );
}
