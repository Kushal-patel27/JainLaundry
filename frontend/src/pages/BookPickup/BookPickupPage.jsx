import { UpcomingPageNotice } from '../UpcomingPageNotice';

export function BookPickupPage({ onBackHome }) {
  return (
    <UpcomingPageNotice
      kicker="Upcoming Page · Pickup Scheduling"
      title="Book a Pickup"
      description="This dedicated scheduling page will expand the landing page's pickup request workflow with full locality verification and pickup coordination."
      onBackHome={onBackHome}
    />
  );
}
