import { ThemeProvider } from '@/components/ThemeProvider';
import CaseStudies from '../CaseStudies';

export default function CaseStudiesExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <CaseStudies />
      </div>
    </ThemeProvider>
  );
}