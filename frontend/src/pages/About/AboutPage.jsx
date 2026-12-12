import { UpcomingPageNotice } from '../UpcomingPageNotice';

export function AboutPage({ onBackHome }) {
  return (
    <UpcomingPageNotice
      kicker="Upcoming Page · About"
      title="About JainLaundry"
      description="This dedicated page will share the story of JainLaundry, our garment care philosophy ('Care in Every Thread.'), and our approach to fabric preservation."
      onBackHome={onBackHome}
    />
  );
}
