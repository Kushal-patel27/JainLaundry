import { UpcomingPageNotice } from '../UpcomingPageNotice';

export function PrivacyPolicyPage({ onBackHome }) {
  return (
    <UpcomingPageNotice
      kicker="Upcoming Page · Legal"
      title="Privacy Policy"
      description="JainLaundry's privacy notice detailing how pickup addresses and contact preferences are handled will be published here."
      onBackHome={onBackHome}
    />
  );
}
