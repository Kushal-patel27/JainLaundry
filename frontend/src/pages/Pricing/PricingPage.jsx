import { UpcomingPageNotice } from '../UpcomingPageNotice';

export function PricingPage({ onBackHome }) {
  return (
    <UpcomingPageNotice
      kicker="Upcoming Page · Pricing"
      title="Garment Care Rate Guide"
      description="Verified per-kilogram and per-garment pricing tables will be published here once official rate cards are provided."
      onBackHome={onBackHome}
    />
  );
}
