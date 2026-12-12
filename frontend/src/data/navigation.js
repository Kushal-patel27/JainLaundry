import { ROUTE_PATHS } from '../utils/constants';

export const NAV_ITEMS = [
  { label: 'Home', sectionId: 'home', path: ROUTE_PATHS.home },
  { label: 'Services', sectionId: 'services', path: ROUTE_PATHS.services },
  { label: 'How It Works', sectionId: 'how-it-works', path: ROUTE_PATHS.howItWorks },
  { label: 'About', sectionId: 'about', path: ROUTE_PATHS.about },
  { label: 'Contact', sectionId: 'contact', path: ROUTE_PATHS.contact },
];

export const UPCOMING_PAGES = [
  { label: 'Services Catalogue', path: ROUTE_PATHS.services },
  { label: 'Pricing Guide', path: ROUTE_PATHS.pricing },
  { label: 'About Our Craft', path: ROUTE_PATHS.about },
  { label: 'Book a Pickup', path: ROUTE_PATHS.bookPickup },
  { label: 'Contact & Areas', path: ROUTE_PATHS.contact },
  { label: 'Privacy Policy', path: ROUTE_PATHS.privacy },
  { label: 'Terms & Conditions', path: ROUTE_PATHS.terms },
];
