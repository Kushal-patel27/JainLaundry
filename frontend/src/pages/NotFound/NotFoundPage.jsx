import { UpcomingPageNotice } from '../UpcomingPageNotice';

export function NotFoundPage({ onBackHome }) {
  return (
    <UpcomingPageNotice
      kicker="404"
      title="Page not found"
      description="The page you requested is not available. Please return to the JainLaundry landing page."
      onBackHome={onBackHome}
    />
  );
}
