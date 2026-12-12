import { ROUTE_PATHS } from '../utils/constants';
import { HomePage } from '../pages/Home/HomePage';
import { ServicesPage } from '../pages/Services/ServicesPage';
import { AboutPage } from '../pages/About/AboutPage';
import { ContactPage } from '../pages/Contact/ContactPage';
import { BookPickupPage } from '../pages/BookPickup/BookPickupPage';
import { PricingPage } from '../pages/Pricing/PricingPage';
import { PrivacyPolicyPage } from '../pages/PrivacyPolicy/PrivacyPolicyPage';
import { TermsConditionsPage } from '../pages/TermsConditions/TermsConditionsPage';
import { NotFoundPage } from '../pages/NotFound/NotFoundPage';

export function AppRoutes({ currentPath, onNavigateSection, onNavigatePage }) {
  const goHome = () => onNavigatePage(ROUTE_PATHS.home);

  switch (currentPath) {
    case ROUTE_PATHS.home:
    case '':
      return (
        <HomePage
          onNavigateSection={onNavigateSection}
          onNavigatePage={onNavigatePage}
        />
      );
    case ROUTE_PATHS.services:
      return <ServicesPage onBackHome={goHome} />;
    case ROUTE_PATHS.about:
      return <AboutPage onBackHome={goHome} />;
    case ROUTE_PATHS.contact:
      return <ContactPage onBackHome={goHome} />;
    case ROUTE_PATHS.bookPickup:
      return <BookPickupPage onBackHome={goHome} />;
    case ROUTE_PATHS.pricing:
      return <PricingPage onBackHome={goHome} />;
    case ROUTE_PATHS.privacy:
      return <PrivacyPolicyPage onBackHome={goHome} />;
    case ROUTE_PATHS.terms:
      return <TermsConditionsPage onBackHome={goHome} />;
    default:
      return <NotFoundPage onBackHome={goHome} />;
  }
}
