import { NAV_ITEMS, UPCOMING_PAGES } from '../../data/navigation';
import { BRAND, CONTACT } from '../../utils/constants';
import { buildDirectWhatsAppUrl } from '../../utils/formatters';
import { WhatsAppIcon } from '../common/WhatsAppFloatButton';

export function Footer({ onNavigateSection, onNavigatePage }) {
  return (
    <footer className="border-t border-[#BDE6F5]/15 bg-[#071536] text-[#FDF9F3]/85">
      <div className="w-full px-5 pt-10 pb-20 sm:py-14 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="rounded-xl bg-[#FDF9F3] p-2">
                <img
                  src={BRAND.logoSrc}
                  alt="JainLaundry"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-extrabold tracking-[0.06em] text-[#FDF9F3]">
                  JAIN
                </span>
                <span className="text-[10px] font-bold tracking-[0.34em] uppercase text-[#1AA3D9]">
                  LAUNDRY
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#BDE6F5]/75">
              {BRAND.supportingLine} Built on trust, clean water freshness, and thoughtful doorstep
              garment care.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm text-[#FDF9F3]/90">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex w-fit items-center gap-2 font-semibold transition hover:text-[#1AA3D9]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#1AA3D9]" />
                <span>{CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT.emailHref}
                className="inline-flex w-fit items-center gap-2 font-semibold transition hover:text-[#1AA3D9]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#1AA3D9]" />
                <span>{CONTACT.email}</span>
              </a>
              <a
                href={buildDirectWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex w-fit items-center gap-2 rounded-full border border-[#1AA3D9]/45 bg-[#0B1F4B] px-3.5 py-1.5 text-xs font-bold tracking-[0.06em] uppercase text-[#BDE6F5] transition hover:border-[#1AA3D9] hover:text-[#FDF9F3]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#1AA3D9]" />
                <span>WhatsApp Message</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#1AA3D9]">
              Landing Sections
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 sm:block sm:space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(item.sectionId)}
                    className="font-medium text-[#FDF9F3]/80 transition hover:text-[#1AA3D9] cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#1AA3D9]">
              Upcoming Pages (Text Preview)
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 sm:gap-y-2.5 text-sm">
              {UPCOMING_PAGES.map((page) => (
                <li key={page.path}>
                  <button
                    type="button"
                    onClick={() => onNavigatePage(page.path)}
                    className="text-left font-medium text-[#FDF9F3]/75 transition hover:text-[#1AA3D9] cursor-pointer"
                  >
                    {page.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#BDE6F5]/15 pt-6 text-xs text-[#BDE6F5]/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} JainLaundry. All rights reserved.</p>
          <p className="font-semibold tracking-wide text-[#BDE6F5]">
            {BRAND.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
