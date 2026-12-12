import { motion } from 'framer-motion';
import { HOW_IT_WORKS_STEPS } from '../../data/services';
import {
  DeliveryProcessIllustration,
  FoldedGarmentsIllustration,
  LaundryBagIllustration,
  WashingDrumIllustration,
} from '../../components/animations/GarmentIllustrations';
import { ContinuousJourneyConnector } from '../../components/animations/WaterWaveBackdrop';
import { EditorialSectionHeader } from '../../components/common/EditorialPrimitives';

function renderStepArtwork(key) {
  switch (key) {
    case 'calendarBag':
      return <FoldedGarmentsIllustration className="w-24 h-24" />;
    case 'laundryBag':
      return <LaundryBagIllustration className="w-24 h-24" />;
    case 'washingDrum':
      return <WashingDrumIllustration className="w-24 h-24" />;
    case 'deliveryProcess':
      return <DeliveryProcessIllustration className="w-24 h-24" />;
    default:
      return <LaundryBagIllustration className="w-24 h-24" />;
  }
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 relative overflow-hidden border-b border-[#0B1F4B]/12 bg-[#BDE6F5]/25 py-10 sm:py-12 lg:min-h-[calc(100vh-72px)] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <EditorialSectionHeader
            kicker="How It Works"
            title="Fresh laundry in four seamless steps."
            subtitle="A clean, transparent cycle from scheduling pickup to crisp doorstep delivery."
            wide
          />
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0B1F4B] px-4 py-2 text-xs font-bold tracking-[0.14em] uppercase text-[#BDE6F5] self-start md:self-auto shrink-0">
            01 — 04 Care Cycle
          </span>
        </div>

        <div className="mt-6">
          <ContinuousJourneyConnector />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col rounded-2xl border border-[#0B1F4B]/14 bg-[#FDF9F3] p-5 shadow-[0_12px_28px_-18px_rgba(11,31,75,0.2)] transition hover:border-[#1AA3D9]"
            >
              <div className="flex items-center justify-between border-b border-[#0B1F4B]/10 pb-3">
                <span className="font-display text-2xl font-extrabold text-[#1AA3D9]">
                  {item.step}
                </span>
                <span className="rounded-full bg-[#BDE6F5]/70 px-3 py-0.5 text-[10px] font-bold tracking-[0.16em] uppercase text-[#0B1F4B]">
                  Step {item.step}
                </span>
              </div>

              <div className="my-4 flex items-center justify-center">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#0B1F4B]/10 bg-[#BDE6F5]/25">
                  {renderStepArtwork(item.illustrationKey)}
                </div>
              </div>

              <h3 className="font-display text-lg font-bold leading-snug text-[#0B1F4B]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#0B1F4B]/75">
                {item.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
