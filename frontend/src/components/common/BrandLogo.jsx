import { BRAND } from '../../utils/constants';

function HeaderWasherIcon({ className = 'h-10 w-10' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer washing machine cabinet with bottom gap for J drum */}
      <path
        d="M21 56H15.5C11.36 56 8 52.64 8 48.5V15.5C8 11.36 11.36 8 15.5 8H48.5C52.64 8 56 11.36 56 15.5V48.5C56 52.64 52.64 56 48.5 56H42"
        stroke="#0B1F4B"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Top control panel divider */}
      <path d="M8 19.5H56" stroke="#0B1F4B" strokeWidth="3.2" />

      {/* Top-left control dials */}
      <circle cx="17.5" cy="13.8" r="2.2" fill="#0B1F4B" />
      <circle cx="24.5" cy="13.8" r="2.2" fill="#0B1F4B" />

      {/* Top-right cyan cycle pill */}
      <rect
        x="37.5"
        y="11.4"
        width="11.5"
        height="4.8"
        rx="2.4"
        stroke="#1AA3D9"
        strokeWidth="2"
      />
      <path d="M40.5 13.8H46" stroke="#1AA3D9" strokeWidth="1.6" strokeLinecap="round" />

      {/* J-shaped drum outline */}
      <path
        d="M35.5 24.5C26 23 17.5 30 17.5 39.2C17.5 47.6 24.3 54 32.5 54"
        stroke="#0B1F4B"
        strokeWidth="3"
        strokeLinecap="butt"
      />
      <path
        d="M41.5 24V39.5C41.5 47.8 35.8 53.5 27.5 53.2"
        stroke="#0B1F4B"
        strokeWidth="5.8"
        strokeLinecap="round"
      />
      <path d="M38.6 24H44.4" stroke="#0B1F4B" strokeWidth="5.8" strokeLinecap="butt" />

      {/* Cyan water waves inside drum */}
      <path
        d="M20.2 39.2C23.1 37.3 25.8 37.3 28.6 39.2C31.3 41 34 41 36.8 39.2V41.8C34 43.6 31.3 43.6 28.6 41.8C25.8 40 23.1 40 20.2 41.8V39.2Z"
        fill="#1AA3D9"
      />
      <path
        d="M20.5 44C23.3 42.3 26 42.3 28.7 44C31.4 45.7 34 45.7 36.6 44C35.2 48.2 31.5 50.8 27.6 50.6C23.9 50.4 21.1 47.7 20.5 44Z"
        fill="#1AA3D9"
      />
    </svg>
  );
}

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
      className="group inline-flex items-center gap-1.5 sm:gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3D9] rounded-xl cursor-pointer"
      aria-label="JainLaundry Home"
    >
      <div className="relative flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center overflow-hidden rounded-xl bg-[#FDF9F3] ring-1 ring-[#0B1F4B]/15 transition-transform duration-300 group-hover:scale-[1.04]">
        <HeaderWasherIcon className="h-10 w-10" />
      </div>

      {/* Typography matching user specification: Bold geometric JAIN + wide-spaced LAUNDRY */}
      <div className="flex flex-col items-center leading-none">
        <span className="font-display text-xl sm:text-[1.45rem] font-extrabold tracking-[0.06em] text-[#0B1F4B]">
          JAIN
        </span>
        <div className="mt-1 flex items-center gap-1.5">
          <span className="h-[2px] w-2 sm:w-3 rounded-full bg-[#1AA3D9]" />
          <span className="font-sans-ui text-[9px] font-bold tracking-[0.24em] sm:tracking-[0.38em] text-[#0B1F4B] uppercase pl-[0.38em]">
            LAUNDRY
          </span>
          <span className="h-[2px] w-2 sm:w-3 rounded-full bg-[#1AA3D9]" />
        </div>
      </div>
    </button>
  );
}
