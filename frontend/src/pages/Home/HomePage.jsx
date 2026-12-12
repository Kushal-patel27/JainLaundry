import { useState } from 'react';
import { SERVICES_DATA } from '../../data/services';
import { HeroSection } from '../../sections/Hero/HeroSection';
import { ServicesSection } from '../../sections/Services/ServicesSection';
import { HowItWorksSection } from '../../sections/HowItWorks/HowItWorksSection';
import { BrandStorySection } from '../../sections/About/BrandStorySection';
import { WhyJainLaundrySection } from '../../sections/WhyChooseUs/WhyJainLaundrySection';
import { LocationBookingSection } from '../../sections/ServiceAreas/LocationBookingSection';
import { FinalBrandStatementSection } from '../../sections/Contact/FinalBrandStatementSection';

export function HomePage({ onNavigateSection, onNavigatePage }) {
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICES_DATA[0].name);

  const handleSelectServiceForPickup = (serviceName) => {
    setSelectedService(serviceName);
    onNavigateSection('book-pickup');
  };

  return (
    <main>
      <HeroSection
        selectedArea={selectedArea}
        onSelectArea={setSelectedArea}
        onBookPickup={() => onNavigateSection('book-pickup')}
        onExploreServices={() => onNavigateSection('services')}
      />

      <ServicesSection onSelectServiceForPickup={handleSelectServiceForPickup} />

      <HowItWorksSection />

      <BrandStorySection />

      <WhyJainLaundrySection />

      <LocationBookingSection
        selectedArea={selectedArea}
        onSelectArea={setSelectedArea}
        selectedService={selectedService}
        onSelectService={setSelectedService}
      />

      <FinalBrandStatementSection
        onBookPickup={() => onNavigateSection('book-pickup')}
        onNavigatePage={onNavigatePage}
      />
    </main>
  );
}
