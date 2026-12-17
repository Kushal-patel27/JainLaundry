import { useState } from 'react';
import { CONTACT } from '../../utils/constants';
import { buildDirectWhatsAppUrl } from '../../utils/formatters';
import { ActionButton } from '../../components/common/EditorialPrimitives';
import { WhatsAppIcon } from '../../components/common/WhatsAppFloatButton';

export function ContactPage({ onBackHome }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const customMessage = [
    'Hello JainLaundry,',
    name.trim() ? `My name is ${name.trim()}.` : null,
    message.trim() || 'I would like to inquire about laundry pickup and garment care.',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsAppHref = buildDirectWhatsAppUrl(customMessage);

  return (
    <main className="min-h-[70vh] w-full bg-[#FDF9F3] py-8 sm:py-12">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-8 rounded-[2rem] border border-[#0B1F4B]/14 bg-[#FFFDF9] p-5 sm:p-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="kicker-pill inline-flex items-center gap-2 rounded-full border border-[#1AA3D9]/35 bg-[#BDE6F5]/50 px-3.5 py-1 text-[#0B1F4B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1AA3D9]" />
              Contact & Direct WhatsApp
            </span>
            <h1 className="font-display mt-5 text-4xl font-extrabold text-[#0B1F4B] sm:text-5xl">
              Reach JainLaundry Directly.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#0B1F4B]/78">
              Call, email, or send us a direct WhatsApp message for doorstep pickup scheduling,
              fabric care guidance, or order updates.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={CONTACT.phoneHref}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#0B1F4B]/14 bg-[#FDF9F3] p-4 transition hover:border-[#1AA3D9]"
              >
                <div>
                  <p className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#1AA3D9]">
                    Phone & WhatsApp
                  </p>
                  <p className="mt-1 font-display text-base sm:text-lg font-bold text-[#0B1F4B]">
                    {CONTACT.phoneDisplay}
                  </p>
                </div>
                <span className="text-sm font-bold text-[#1AA3D9]">Call →</span>
              </a>

              <a
                href={CONTACT.emailHref}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#0B1F4B]/14 bg-[#FDF9F3] p-4 transition hover:border-[#1AA3D9]"
              >
                <div>
                  <p className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#1AA3D9]">
                    Email
                  </p>
                  <p className="mt-1 font-display text-base sm:text-lg font-bold text-[#0B1F4B]">
                    {CONTACT.email}
                  </p>
                </div>
                <span className="text-sm font-bold text-[#1AA3D9]">Email →</span>
              </a>
            </div>

            <div className="mt-8">
              <ActionButton variant="outline" onClick={onBackHome}>
                <span>← Return to Landing Page</span>
              </ActionButton>
            </div>
          </div>

          <div className="rounded-2xl border border-[#0B1F4B]/12 bg-[#FDF9F3] p-4 sm:p-8 lg:col-span-6">
            <p className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#1AA3D9]">
              Quick WhatsApp Message
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#0B1F4B]">
              Start a direct WhatsApp chat
            </h2>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[#0B1F4B]/70"
                >
                  Your Name (Optional)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-2 w-full rounded-xl border border-[#0B1F4B]/20 bg-[#FFFDF9] px-4 py-3 text-sm font-medium text-[#0B1F4B] placeholder:text-[#0B1F4B]/40 focus:border-[#1AA3D9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[#0B1F4B]/70"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about pickup availability, dry cleaning, steam press, or pricing..."
                  className="mt-2 w-full rounded-xl border border-[#0B1F4B]/20 bg-[#FFFDF9] px-4 py-3 text-sm font-medium text-[#0B1F4B] placeholder:text-[#0B1F4B]/40 focus:border-[#1AA3D9] focus:outline-none"
                />
              </div>

              <ActionButton
                variant="cyan"
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full justify-center"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Send Direct WhatsApp Message</span>
                <span aria-hidden="true">→</span>
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
