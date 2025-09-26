import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedCounter } from './AnimatedCounter';

interface HeroSectionProps {
  onViewCaseStudies?: () => void;
  onContact?: () => void;
}

export function HeroSection({ onViewCaseStudies, onContact }: HeroSectionProps) {
  const kpis = [
    { label: 'People Joined', value: '16.5M' },
    { label: 'Video Views', value: '5B' },
    { label: 'Engagements', value: '22B' },
    { label: 'Active Brands', value: '12k' },
    { label: 'Brand Sales', value: '$375M' }
  ];

  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-br from-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Skip to content link for accessibility */}
          <a 
            href="#main-content" 
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md"
            data-testid="skip-to-content"
          >
            Skip to main content
          </a>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground tracking-tight">
              Product Manager
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Transforming complex problems into scalable solutions that drive 
              measurable business growth across B2B SaaS and mobile commerce.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              onClick={onViewCaseStudies}
              data-testid="button-view-case-studies"
              className="w-full sm:w-auto"
            >
              View Case Studies
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={onContact}
              data-testid="button-contact"
              className="w-full sm:w-auto"
            >
              Get In Touch
            </Button>
          </div>

          {/* Animated KPI Counters */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 mt-16 max-w-4xl mx-auto">
            {kpis.map((kpi, index) => (
              <div 
                key={kpi.label}
                className="text-center space-y-2 p-4 rounded-lg bg-card/50 backdrop-blur-sm border hover-elevate transition-all duration-200"
                data-testid={`kpi-${kpi.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="text-2xl lg:text-3xl font-bold text-primary">
                  <AnimatedCounter 
                    value={kpi.value} 
                    duration={2000 + (index * 500)}
                  />
                </div>
                <div className="text-sm text-muted-foreground font-medium">
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>

          {/* Professional Summary */}
          <div className="max-w-2xl mx-auto mt-12 p-6 bg-card/30 backdrop-blur-sm rounded-lg border">
            <p className="text-muted-foreground leading-relaxed">
              6+ years of experience across B2B SaaS and B2C commerce, specializing in 
              ERP systems, mobile commerce, and fintech integrations. Expert in taking 
              products from discovery through execution to adoption.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}