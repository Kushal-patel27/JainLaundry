import { ActionButton } from '../components/common/EditorialPrimitives';

/**
 * Text-only placeholder for secondary pages to be built in subsequent phases.
 */
export function UpcomingPageNotice({ kicker, title, description, onBackHome }) {
  return (
    <main className="min-h-[70vh] w-full bg-[#FDF9F3] py-8 sm:py-12">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="rounded-[2rem] border border-[#0B1F4B]/14 bg-[#FFFDF9] p-5 sm:p-14">
          <span className="kicker-pill inline-flex items-center gap-2 rounded-full border border-[#1AA3D9]/35 bg-[#BDE6F5]/50 px-3.5 py-1 text-[#0B1F4B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1AA3D9]" />
            {kicker}
          </span>
          <h1 className="font-display mt-5 text-4xl font-extrabold text-[#0B1F4B] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#0B1F4B]/80">{description}</p>
          <p className="mt-4 text-sm font-semibold text-[#1AA3D9]">
            Status: Placeholder text only — full page experience will be built in an upcoming phase.
          </p>
          <div className="mt-8">
            <ActionButton variant="primary" onClick={onBackHome}>
              <span>← Return to Landing Page</span>
            </ActionButton>
          </div>
        </div>
      </div>
    </main>
  );
}
