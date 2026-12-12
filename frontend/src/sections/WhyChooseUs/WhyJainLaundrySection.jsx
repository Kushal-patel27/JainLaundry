import { motion } from 'framer-motion';
import { CARE_PILLARS } from '../../data/services';
import { FoldedGarmentsIllustration } from '../../components/animations/GarmentIllustrations';
import { EditorialSectionHeader } from '../../components/common/EditorialPrimitives';

export function WhyJainLaundrySection() {
  return (
    <section className="overflow-hidden border-b border-[#0B1F4B]/12 bg-[#FDF9F3] py-16 sm:py-22">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <EditorialSectionHeader
              kicker="Why JainLaundry"
              title="Built around trust, water science, and crisp finishing."
              subtitle="We focus on dependable garment care fundamentals rather than empty promises."
            />

            <div className="mt-8 flex items-center gap-5 rounded-3xl border border-[#1AA3D9]/35 bg-[#BDE6F5]/35 px-6 py-5">
              <FoldedGarmentsIllustration className="h-24 w-24 shrink-0" />
              <div>
                <p className="font-display text-xl font-bold text-[#0B1F4B]">
                  Ready to wear,
                </p>
                <p className="text-sm font-semibold text-[#1AA3D9]">
                  never re-ironed at home.
                </p>
              </div>
            </div>
          </div>

          {/* Right Structured Standards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CARE_PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-[#0B1F4B]/12 bg-[#FFFDF9] p-6 transition hover:border-[#1AA3D9]/55"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#BDE6F5]/65 font-display text-lg font-extrabold text-[#0B1F4B]">
                    {pillar.index}
                  </span>
                  <h3 className="font-display mt-4 text-xl font-bold text-[#0B1F4B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B1F4B]/78">{pillar.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
