import { UpcomingPageNotice } from '../UpcomingPageNotice';

export function ContactPage({ onBackHome }) {
  return (
    <UpcomingPageNotice
      kicker="Upcoming Page · Contact"
      title="Contact & Service Inquiries"
      description="This dedicated page will house verified store hours, neighborhood pickup coverage details, and direct communication channels once finalized."
      onBackHome={onBackHome}
    />
  );
}
