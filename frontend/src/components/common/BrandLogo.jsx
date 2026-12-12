import { BRAND } from '../../utils/constants';

/**
 * Official JainLaundry Brand Lockup:
 * Bold, modern geometric sans-serif "JAIN" (#0B1F4B) + wide-spaced capitals "LAUNDRY"
 * flanked by Bright Blue (#1AA3D9) bars, paired with the official washing machine emblem.
 */
export function BrandLogo({ variant = 'default', onClick }) {
  if (variant === 'navy-plaque') {
    return (
      <div className="inline-flex flex-col items-center gap-4">
        <div className="rounded-3xl bg-[#FDF9F3] px-7 py-6 shadow-lg ring-2 ring-[#BDE6F5]/45">
          <img
            src={BRAND.logoSrc}
            alt="JainLaundry Official Logo"
            className="h-28 w-auto object-contain sm:h-32"
          />
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3D9] rounded-xl cursor-pointer"
      aria-label="JainLaundry Home"
    >
      <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-[#FDF9F3] ring-1 ring-[#0B1F4B]/15 transition-transform duration-300 group-hover:scale-[1.04]">
        <img
          src={BRAND.logoSrc}
          alt="JainLaundry"
          className="h-10 w-10 object-contain mix-blend-multiply"
        />
      </div>

      {/* Typography matching user specification: Bold geometric JAIN + wide-spaced LAUNDRY */}
      <div className="flex flex-col items-center leading-none">
        <span className="font-display text-[1.45rem] font-extrabold tracking-[0.06em] text-[#0B1F4B]">
          JAIN
        </span>
        <div className="mt-1 flex items-center gap-1.5">
          <span className="h-[2px] w-3 rounded-full bg-[#1AA3D9]" />
          <span className="font-sans-ui text-[9px] font-bold tracking-[0.38em] text-[#0B1F4B] uppercase pl-[0.38em]">
            LAUNDRY
          </span>
          <span className="h-[2px] w-3 rounded-full bg-[#1AA3D9]" />
        </div>
      </div>
    </button>
  );
}
