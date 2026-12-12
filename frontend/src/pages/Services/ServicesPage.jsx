import { UpcomingPageNotice } from '../UpcomingPageNotice';

export function ServicesPage({ onBackHome }) {
  return (
    <UpcomingPageNotice
      kicker="Upcoming Page · Services"
      title="JainLaundry Services Directory"
      description="This dedicated page will present detailed garment-by-garment care guides for Wash & Fold, Wash & Iron, Steam Ironing, Dry Cleaning, Premium Garment Care, and Pickup & Delivery."
      onBackHome={onBackHome}
    />
  );
}
