import { UpcomingPageNotice } from '../UpcomingPageNotice';

export function TermsConditionsPage({ onBackHome }) {
  return (
    <UpcomingPageNotice
      kicker="Upcoming Page · Legal"
      title="Terms & Conditions"
      description="Standard garment care, inspection, and doorstep pickup terms for JainLaundry will be published on this page."
      onBackHome={onBackHome}
    />
  );
}
