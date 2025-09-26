import { HeroSection } from '../HeroSection';

export default function HeroSectionExample() {
  const handleViewCaseStudies = () => {
    console.log('View Case Studies clicked');
  };

  const handleContact = () => {
    console.log('Contact clicked');
  };

  return (
    <div className="min-h-screen">
      <HeroSection 
        onViewCaseStudies={handleViewCaseStudies}
        onContact={handleContact}
      />
    </div>
  );
}