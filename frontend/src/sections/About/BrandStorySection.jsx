import { motion } from 'framer-motion';
import {
  EditorialWaveUnderline,
  FloatingShirtIllustration,
  SteamIronIllustration,
} from '../../components/animations/GarmentIllustrations';

export function BrandStorySection() {
  return (
    <section id="about" className="scroll-mt-16 overflow-hidden border-b border-[#0B1F4B]/12 bg-[#0B1F4B] py-16 text-[#FDF9F3] sm:py-22">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Storytelling Composition */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-[2rem] border border-[#BDE6F5]/25 bg-[#112A63] p-7 sm:p-10">
              <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.2em] uppercase text-[#BDE6F5]">
                <span>Garment Craft</span>
                <span className="text-[#1AA3D9]">Wash · Steam · Fold</span>
              </div>

              <div className="my-7 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2">
                <div className="flex flex-col items-center justify-center rounded-2xl bg-[#FDF9F3] p-6 text-[#0B1F4B] shadow-md">
                  <FloatingShirtIllustration className="w-36 h-36" animate />
                  <span className="mt-3 text-[11px] font-bold tracking-[0.16em] uppercase text-[#0B1F4B]">
                    Gentle Suspension
                  </span>
                </div>
                <div className="flex flex-col items-center justify-center rounded-2xl bg-[#FDF9F3] p-6 text-[#0B1F4B] shadow-md">
                  <SteamIronIllustration className="w-40 h-36" animate />
                  <span className="mt-3 text-[11px] font-bold tracking-[0.16em] uppercase text-[#0B1F4B]">
                    Measured Steam
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col items-center text-center">
                <p className="font-display text-2xl font-bold tracking-tight text-[#FDF9F3]">
                  &ldquo;Care in Every Thread.&rdquo;
                </p>
                <EditorialWaveUnderline className="mt-1 w-44 h-5" />
              </div>
            </div>
          </motion.div>

          {/* Right Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span className="kicker-pill inline-flex items-center gap-2 rounded-full border border-[#BDE6F5]/30 bg-[#1AA3D9]/20 px-3.5 py-1 text-[#BDE6F5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1AA3D9]" />
              Our Philosophy
            </span>
            <h2 className="font-display mt-4 text-4xl font-extrabold leading-[1.06] text-[#FDF9F3] sm:text-5xl">
              Care in Every Thread.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-[1.8] text-[#BDE6F5]/90">
              <p>
                Laundry is never just about surface freshness. Every shirt collar, cotton weave, and
                tailored lining responds directly to how it is sorted, washed, dried, and pressed.
              </p>
              <p>
                At JainLaundry, garment care is treated with quiet precision—dedicated fabric sorting,
                measured water movement, and calibrated steam finishing that preserves fit, softness,
                and longevity.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#BDE6F5]/20 pt-7 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#BDE6F5]/20 bg-[#0B1F4B]/55 p-5">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1AA3D9]">
                  Fabric Respect
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#FDF9F3]/85">
                  Separate handling for daily cottons, crisp workwear, and delicate weaves.
                </p>
              </div>
              <div className="rounded-2xl border border-[#BDE6F5]/20 bg-[#0B1F4B]/55 p-5">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1AA3D9]">
                  Doorstep Ease
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#FDF9F3]/85">
                  Scheduled pickup and transparent communication from collection to return.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
